/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║         TOSCA Subset (Entity-Graph JSON) Parser              ║
 * ║                                                              ║
 * ║  Parses the JSON-based TOSCA Commander Subset/Workspace      ║
 * ║  export format and normalises it into the same shape         ║
 * ║  that the existing Playwright generators consume.            ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 * INPUT SHAPE (after gunzip):
 *   { "Entities": [
 *       { "ObjectClass": "TCProject"|"XModule"|"TestCase"|...,
 *         "Surrogate": "<uuid>",
 *         "Attributes": { ... },
 *         "Assocs":     { <linkName>: [ "<uuid>", ... ], ... } },
 *       ...
 *   ]}
 *
 * OUTPUT SHAPE (consumed by playwright-generator.js):
 *   { metadata, modules: [...], testData: [], testCases: [...] }
 */

/**
 * XParam names that are TOSCA engine metadata, not real locators.
 * These are skipped when building locator info for an element.
 */
const ENGINE_PARAM_NAMES = new Set([
  'Engine', 'SelfHealingData', 'BusinessAssociation', 'Tag', 'Parameter',
  'ControlFramework', 'IgnoreAriaControls', 'EnableSlotContentHandling',
  'SpecialExecutionTask', 'FireEvent', 'LocalizedControlType',
  'ExplicitName', 'JSClick'
]);

/**
 * Main entry — accepts decompressed JSON text (or parsed object) and returns
 * the normalised structure.
 */
function parseToscaSubset(jsonText) {
  const data = typeof jsonText === 'string' ? JSON.parse(jsonText) : jsonText;
  const entities = data.Entities || [];

  // Build lookup indexes
  const bySurrogate = new Map();
  const byClass = new Map();
  for (const e of entities) {
    bySurrogate.set(e.Surrogate, e);
    if (!byClass.has(e.ObjectClass)) byClass.set(e.ObjectClass, []);
    byClass.get(e.ObjectClass).push(e);
  }

  // ── Metadata ────────────────────────────────────────────────────────────
  const project = (byClass.get('TCProject') || [])[0];
  const metadata = {
    name: (project && project.Attributes && project.Attributes.Name) || 'TOSCASuite',
    version: 'TOSCA-Subset',
    exportDate: new Date().toISOString()
  };

  // ── Modules ─────────────────────────────────────────────────────────────
  const usedClassNames = new Set();
  const modules = (byClass.get('XModule') || []).map(m =>
    parseModule(m, bySurrogate, usedClassNames)
  );

  // Map raw module name → sanitised class name (for step→module resolution)
  const moduleNameMap = new Map();
  modules.forEach(m => moduleNameMap.set(m.originalName, m.name));

  // ── Test Cases ──────────────────────────────────────────────────────────
  const testCases = (byClass.get('TestCase') || []).map(tc =>
    parseTestCase(tc, bySurrogate, moduleNameMap, modules)
  );

  return {
    metadata,
    modules,
    testData: [],         // Subset format has no explicit DataSets
    testCases
  };
}

// ═══════════════════════════════════════════════════════════════════════════════
// MODULES
// ═══════════════════════════════════════════════════════════════════════════════

function parseModule(mod, bySurrogate, usedClassNames) {
  const rawName = (mod.Attributes && mod.Attributes.Name) || 'UnknownModule';
  const businessType = (mod.Attributes && mod.Attributes.BusinessType) || '';

  // Some modules have a URL stored as one of their own XParam Properties
  const moduleProps = collectParams((mod.Assocs && mod.Assocs.Properties) || [], bySurrogate);
  const url = moduleProps.Url || moduleProps.URL || '';

  // Unique class name across the project
  let className = sanitiseClassName(rawName);
  const base = className;
  let i = 2;
  while (usedClassNames.has(className)) className = `${base}${i++}`;
  usedClassNames.add(className);

  // Parse child XModuleAttributes
  const usedElementNames = new Set();
  const elementSurrs = (mod.Assocs && mod.Assocs.Attributes) || [];
  const elements = elementSurrs
    .map(s => bySurrogate.get(s))
    .filter(e => e && e.ObjectClass === 'XModuleAttribute')
    .map(attr => parseModuleAttribute(attr, bySurrogate, usedElementNames));

  return {
    name: className,
    originalName: rawName,
    technicalType: businessType,
    url,
    elements
  };
}

function parseModuleAttribute(attr, bySurrogate, usedElementNames) {
  const rawName = (attr.Attributes && attr.Attributes.Name) || 'Element';
  const businessType = (attr.Attributes && attr.Attributes.BusinessType) || '';

  // Build a stable, unique identifier within the module
  let name = sanitiseIdentifier(rawName);
  const base = name;
  let i = 2;
  while (usedElementNames.has(name)) name = `${base}${i++}`;
  usedElementNames.add(name);

  const params = collectParams((attr.Assocs && attr.Assocs.Properties) || [], bySurrogate);
  const locators = paramsToLocators(params);

  return {
    name,
    originalName: rawName,
    toscaType: businessType,
    elementType: businessTypeToHtml(businessType),
    locators,
    surrogate: attr.Surrogate
  };
}

/**
 * Collects XParam entities referenced by `surrogates` into a flat
 * { paramName: value } map, skipping engine-only / empty params.
 */
function collectParams(surrogates, bySurrogate) {
  const out = {};
  for (const s of surrogates) {
    const p = bySurrogate.get(s);
    if (!p || p.ObjectClass !== 'XParam') continue;
    const n = p.Attributes && p.Attributes.Name;
    const v = p.Attributes && p.Attributes.Value;
    if (!n || v === undefined || v === '') continue;
    if (ENGINE_PARAM_NAMES.has(n)) continue;
    out[n] = v;
  }
  return out;
}

/**
 * Maps TOSCA XParam properties to the locator keys understood by
 * page-object-generator.js#buildLocator.
 */
function paramsToLocators(params) {
  const out = {};
  if (params.Id)           out.id   = params.Id;
  if (params.RelativeId && !out.id)   out.id    = params.RelativeId;
  if (params.AutomationId && !out.id) out.id    = params.AutomationId;
  if (params.Title)        out.title = params.Title;
  if (params.Caption)      out.text  = params.Caption;
  if (params.InnerText && !out.text) out.text  = params.InnerText;
  if (params.Text && !out.text)      out.text  = params.Text;
  if (params.Name)         out.name  = params.Name;
  if (params.ClassName)    out.class = params.ClassName;
  if (params.XPath)        out.xpath = params.XPath;
  if (params.Path && !out.xpath) out.xpath = params.Path;
  return out;
}

function businessTypeToHtml(bt) {
  const map = {
    Button: 'button',
    TextBox: 'input',
    ComboBox: 'select',
    CheckBox: 'checkbox',
    RadioButton: 'radio',
    Link: 'link',
    Label: 'text',
    ListItem: 'text',
    Cell: 'cell',
    Container: 'div',
    HtmlFrame: 'frame',
    HtmlDocument: 'page',
    GenericGUI: 'element'
  };
  return map[bt] || 'element';
}

// ═══════════════════════════════════════════════════════════════════════════════
// TEST CASES
// ═══════════════════════════════════════════════════════════════════════════════

function parseTestCase(tc, bySurrogate, moduleNameMap, modules) {
  const rawName = (tc.Attributes && tc.Attributes.Name) || 'UnknownTestCase';
  const desc    = (tc.Attributes && tc.Attributes.Description) || rawName;

  const steps = [];
  const items = (tc.Assocs && tc.Assocs.Items) || [];
  for (const s of items) walkStepNode(s, bySurrogate, moduleNameMap, steps);

  return {
    name: sanitiseFileName(rawName),
    originalName: rawName,
    description: desc,
    priority: 'Medium',
    status: 'Active',
    steps
  };
}

/**
 * Recursively walks the step-tree under a TestCase, inlining
 * ReuseableTestStepBlocks at the point of reference.
 */
function walkStepNode(surrogate, bySurrogate, moduleNameMap, steps) {
  const ent = bySurrogate.get(surrogate);
  if (!ent) return;

  switch (ent.ObjectClass) {
    case 'TestStepFolder': {
      const items = (ent.Assocs && ent.Assocs.Items) || [];
      for (const s of items) walkStepNode(s, bySurrogate, moduleNameMap, steps);
      return;
    }
    case 'TestStepFolderReference': {
      // Follow the reference to the reusable block, then walk its items
      const reused = (ent.Assocs && ent.Assocs.ReusedItem) || [];
      for (const r of reused) walkStepNode(r, bySurrogate, moduleNameMap, steps);
      return;
    }
    case 'ReuseableTestStepBlock': {
      const items = (ent.Assocs && ent.Assocs.Items) || [];
      for (const s of items) walkStepNode(s, bySurrogate, moduleNameMap, steps);
      return;
    }
    case 'XTestStep': {
      emitStepsForXTestStep(ent, bySurrogate, moduleNameMap, steps);
      return;
    }
    default:
      // Unknown node type — skip silently
      return;
  }
}

/**
 * One XTestStep can carry several XTestStepValues (one per acted-upon
 * ModuleAttribute). Each value becomes a single normalised step.
 */
function emitStepsForXTestStep(step, bySurrogate, moduleNameMap, steps) {
  const moduleSurr = ((step.Assocs && step.Assocs.Module) || [])[0];
  const mod = moduleSurr && bySurrogate.get(moduleSurr);
  if (!mod) return;

  const moduleClassName = moduleNameMap.get(mod.Attributes && mod.Attributes.Name);
  if (!moduleClassName) return;

  const stepName = (step.Attributes && step.Attributes.Name) || '';
  const valueSurrs = (step.Assocs && step.Assocs.TestStepValues) || [];

  for (const vs of valueSurrs) {
    const val = bySurrogate.get(vs);
    if (!val || val.ObjectClass !== 'XTestStepValue') continue;

    const action = classifyStepValue(val, bySurrogate);
    if (!action) continue;

    steps.push({
      order: steps.length + 1,
      module: moduleClassName,
      action: action.actionType,
      description: stepName,
      actionType: action.actionType,
      target: action.target,
      value: action.value
    });
  }
}

/**
 * Decides what Playwright action a single XTestStepValue represents,
 * based on its Value text and (rarely) ActionMode.
 *
 * Value token vocabulary observed in real TOSCA exports:
 *   {Click}, {click}       → Click
 *   {Down}, {down}         → Click (used to open dropdowns)
 *   {Enter}, {Tab}         → KeyPress
 *   "https://..."          → Navigate
 *   plain text             → Fill
 *   empty                  → Unknown (becomes // TODO in test-generator)
 */
function classifyStepValue(val, bySurrogate) {
  const rawValue = (val.Attributes && val.Attributes.Value) || '';
  const actionMode = val.Attributes && val.Attributes.ActionMode;

  // Resolve target ModuleAttribute name (must match the page object's element name)
  const maSurrs = (val.Assocs && val.Assocs.ModuleAttribute) || [];
  if (!maSurrs.length) return null;
  const ma = bySurrogate.get(maSurrs[0]);
  if (!ma) return null;

  const targetName = sanitiseIdentifier((ma.Attributes && ma.Attributes.Name) || '');
  if (!targetName) return null;

  const trimmed = rawValue.trim();
  const lower = trimmed.toLowerCase();

  // URL → Navigate
  if (/^https?:\/\//i.test(trimmed)) {
    return { actionType: 'Navigate', target: targetName, value: trimmed };
  }

  // Action tokens
  if (lower === '{click}' || lower === '{click}{down}' || lower === '{down}{click}' || lower === '{down}') {
    return { actionType: 'Click', target: targetName, value: '' };
  }
  if (lower === '{enter}') {
    return { actionType: 'KeyPress', target: targetName, value: 'Enter' };
  }
  if (lower === '{tab}') {
    return { actionType: 'KeyPress', target: targetName, value: 'Tab' };
  }

  // Empty value → cannot tell, defer to TODO
  if (!trimmed) {
    return { actionType: 'Unknown', target: targetName, value: '' };
  }

  // ActionMode 69 in this format generally means a Verify
  if (actionMode === '69') {
    return { actionType: 'VerifyText', target: targetName, value: trimmed };
  }

  // Default: treat plain text as Fill input
  return { actionType: 'Fill', target: targetName, value: trimmed };
}

// ═══════════════════════════════════════════════════════════════════════════════
// IDENTIFIER SANITISERS
// ═══════════════════════════════════════════════════════════════════════════════

/** "Defi Portal | Environment" → "DefiPortalEnvironment" */
function sanitiseClassName(name) {
  const out = String(name)
    .replace(/[^A-Za-z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join('');
  if (!out) return 'UnnamedModule';
  return /^[0-9]/.test(out) ? `_${out}` : out;
}

/** "Login Button" → "LoginButton" */
function sanitiseIdentifier(name) {
  const out = String(name)
    .replace(/[^A-Za-z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join('');
  if (!out) return 'Element';
  return /^[0-9]/.test(out) ? `_${out}` : out;
}

/** Safe for use as a filename. */
function sanitiseFileName(name) {
  const out = String(name).replace(/[^A-Za-z0-9_]+/g, '_').replace(/^_+|_+$/g, '');
  return out || 'UnnamedTestCase';
}

module.exports = { parseToscaSubset };
