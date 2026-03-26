// Template type definitions derived from query-schema.json + live testing

export interface TemplateField {
  type: string;
  required?: boolean;
  templateInjection: boolean;
  sources: string[];
  description: string;
  options?: string[];
}

export interface TemplateType {
  category: string;
  label: string;
  description: string;
  fields: Record<string, TemplateField> | string;
  output: string;
  externalRefs: string[];
}

export interface ValueSource {
  label: string;
  description: string;
  color: string;
}

// Service taxonomy for model-query templates
export interface ServiceDef {
  label: string;
  description: string;
  outputType: string;
  requiredFields: string[];
  optionalFields: string[];
}

export const modelServices: Record<string, { label: string; services: Record<string, ServiceDef> }> = {
  read: {
    label: 'Read Services',
    services: {
      findOne: {
        label: 'findOne',
        description: 'Returns a single record matching the where clause, or null',
        outputType: 'Record | null',
        requiredFields: ['model'],
        optionalFields: ['where', 'select', 'populate', 'sort', 'id'],
      },
      find: {
        label: 'find',
        description: 'Returns an array of all records matching the where clause',
        outputType: 'Record[]',
        requiredFields: ['model'],
        optionalFields: ['where', 'select', 'populate', 'sort', 'limit', 'skip', 'distinct', 'vo'],
      },
      count: {
        label: 'count',
        description: 'Returns the number of records matching the where clause',
        outputType: 'number',
        requiredFields: ['model'],
        optionalFields: ['where'],
      },
    },
  },
  write: {
    label: 'Write Services',
    services: {
      create: {
        label: 'create',
        description: 'Creates a new record. Returns the created record.',
        outputType: 'Record (created)',
        requiredFields: ['model', 'data'],
        optionalFields: [],
      },
      update: {
        label: 'update',
        description: 'Updates an existing record. Requires id or where to identify it.',
        outputType: 'Record (updated)',
        requiredFields: ['model', 'data'],
        optionalFields: ['where', 'id'],
      },
      delete: {
        label: 'delete',
        description: 'Deletes a record. Requires id or where to identify it.',
        outputType: 'Record (deleted)',
        requiredFields: ['model'],
        optionalFields: ['where', 'id'],
      },
      updateMany: {
        label: 'updateMany',
        description: 'Bulk updates all records matching the where clause',
        outputType: 'Record[] (updated)',
        requiredFields: ['model', 'where', 'data'],
        optionalFields: [],
      },
      patchMany: {
        label: 'patchMany',
        description: 'Applies JSON Patch operations [{op, path, value}] to matching records',
        outputType: 'Record[] (patched)',
        requiredFields: ['model', 'where', 'data'],
        optionalFields: [],
      },
    },
  },
};

// Model-query field definitions grouped by purpose
export const modelFieldGroups: Record<string, { label: string; description: string; fields: string[] }> = {
  identity: {
    label: 'Identity',
    description: 'Which model and how to find records',
    fields: ['model', 'id', 'where'],
  },
  shaping: {
    label: 'Result Shaping',
    description: 'Control what comes back and how',
    fields: ['select', 'populate', 'sort', 'limit', 'skip', 'distinct', 'vo'],
  },
  mutation: {
    label: 'Mutation',
    description: 'Data to write (create/update/patch)',
    fields: ['data'],
  },
};

// Logic operator taxonomy
export interface LogicOperator {
  name: string;
  description: string;
  example: string;
}

export const logicOperatorGroups: Record<string, { label: string; color: string; operators: LogicOperator[] }> = {
  variable: {
    label: 'Variable Access',
    color: '#10b981',
    operators: [
      { name: 'var', description: 'Reference a value from context by path', example: '{"var": "stepName.field"}' },
    ],
  },
  arithmetic: {
    label: 'Arithmetic',
    color: '#3b82f6',
    operators: [
      { name: '+', description: 'Addition (also concatenation)', example: '{"+": [1, 2, 3]} → 6' },
      { name: '-', description: 'Subtraction', example: '{"-": [10, 3]} → 7' },
      { name: '*', description: 'Multiplication', example: '{"*": [3, 4]} → 12' },
      { name: '/', description: 'Division', example: '{"/": [10, 2]} → 5' },
      { name: '%', description: 'Modulo', example: '{"%": [10, 3]} → 1' },
      { name: 'min', description: 'Minimum value', example: '{"min": [3, 1, 5]} → 1' },
      { name: 'max', description: 'Maximum value', example: '{"max": [3, 1, 5]} → 5' },
    ],
  },
  comparison: {
    label: 'Comparison',
    color: '#f59e0b',
    operators: [
      { name: '==', description: 'Loose equality', example: '{"==": [1, "1"]} → true' },
      { name: '===', description: 'Strict equality', example: '{"===": [1, "1"]} → false' },
      { name: '!=', description: 'Loose inequality', example: '' },
      { name: '>', description: 'Greater than', example: '{">": [5, 3]} → true' },
      { name: '>=', description: 'Greater or equal', example: '' },
      { name: '<', description: 'Less than', example: '' },
      { name: '<=', description: 'Less or equal', example: '' },
    ],
  },
  conditional: {
    label: 'Conditional',
    color: '#8b5cf6',
    operators: [
      { name: 'if', description: 'If-then-else branching', example: '{"if": [cond, "yes", "no"]}' },
      { name: '!!', description: 'Truthy check (double-not)', example: '{"!!": [{"var": "field"}]}' },
      { name: '!', description: 'Logical NOT', example: '{"!": true} → false' },
      { name: 'and', description: 'Logical AND', example: '{"and": [true, true]} → true' },
      { name: 'or', description: 'Logical OR', example: '{"or": [false, true]} → true' },
    ],
  },
  string: {
    label: 'String Operations',
    color: '#ec4899',
    operators: [
      { name: 'cat', description: 'String concatenation', example: '{"cat": ["Hi", " ", "there"]}' },
      { name: 'toLowerCase', description: 'Convert to lowercase', example: '{"toLowerCase": "HELLO"}' },
      { name: 'toUpperCase', description: 'Convert to uppercase', example: '{"toUpperCase": "hello"}' },
      { name: 'trim', description: 'Trim whitespace', example: '{"trim": "  hi  "}' },
      { name: 'replace', description: 'Replace substrings', example: '{"replace": ["hello", ["hello", "hi"]]}' },
      { name: 'substring', description: 'Extract substring', example: '{"substring": ["hello", 0, 2]} → "he"' },
    ],
  },
  array: {
    label: 'Array/Object',
    color: '#14b8a6',
    operators: [
      { name: 'merge', description: 'Merge arrays', example: '{"merge": [[1,2], [3,4]]} → [1,2,3,4]' },
      { name: 'in', description: 'Check if value is in array', example: '{"in": ["a", ["a","b"]]} → true' },
      { name: 'map', description: 'Map over array', example: '{"map": [arr, logic]}' },
      { name: 'filter', description: 'Filter array', example: '{"filter": [arr, logic]}' },
      { name: 'reduce', description: 'Reduce array to single value', example: '{"reduce": [arr, logic, init]}' },
      { name: 'spread', description: 'Merge objects (custom)', example: '{"spread": [{var:"a"}, {var:"b"}]}' },
      { name: 'join', description: 'Join with delimiter (custom)', example: '{"join": [", ", "a", "b"]}' },
      { name: 'without', description: 'Remove items/keys (custom)', example: '{"without": [arr, "remove_me"]}' },
    ],
  },
  utility: {
    label: 'Utility',
    color: '#6b7280',
    operators: [
      { name: 'notEmpty', description: 'True if value is truthy and non-empty', example: '{"notEmpty": "hi"} → true' },
      { name: 'Math', description: 'JS Math object access', example: '{"Math": ["floor", 5.7]} → 5' },
    ],
  },
};

export const templateTypes: Record<string, TemplateType> = {
  'string': {
    category: 'primitive', label: 'String', description: 'Static or interpolated string value',
    fields: { value: { type: 'string', templateInjection: true, sources: ['literal', 'params', 'priorSteps', 'config', 'builtins'], description: 'String value. Supports :param and {{variable}} syntax.' } },
    output: 'string', externalRefs: [],
  },
  'number': {
    category: 'primitive', label: 'Number', description: 'Static numeric value',
    fields: { value: { type: 'number', templateInjection: false, sources: ['literal'], description: 'Numeric literal.' } },
    output: 'number', externalRefs: [],
  },
  'simple-list': {
    category: 'primitive', label: 'Simple List', description: 'Array of strings or numbers',
    fields: { value: { type: 'array<string|number>', templateInjection: true, sources: ['literal', 'params', 'priorSteps'], description: 'Array items can contain template strings.' } },
    output: 'array<string|number>', externalRefs: [],
  },
  'object': {
    category: 'primitive', label: 'Object', description: 'Static or interpolated JSON object',
    fields: { value: { type: 'Record<string, any>', templateInjection: true, sources: ['literal', 'params', 'priorSteps', 'config', 'builtins'], description: 'All nested string values support template injection.' } },
    output: 'object', externalRefs: [],
  },
  'name-value-pair-list': {
    category: 'primitive', label: 'Name-Value Pair List', description: 'Array of {label, value} pairs for dropdowns/selects',
    fields: { value: { type: 'array<{label, value}>', templateInjection: true, sources: ['literal', 'params', 'priorSteps'], description: 'Both label and value fields support template strings.' } },
    output: 'array<{label, value}>', externalRefs: [],
  },
  'model-query': {
    category: 'model', label: 'Model Query', description: 'Execute a CRUD operation against a metamodel',
    fields: {
      model: { type: 'string', required: true, templateInjection: true, sources: ['literal', 'params', 'priorSteps'], description: 'Metamodel name. Links to a metamodel definition. Can be dynamic via :model or {{var}}.' },
      service: { type: 'enum', required: true, templateInjection: false, sources: ['literal'], options: ['findOne', 'find', 'create', 'update', 'delete', 'updateMany', 'patchMany', 'count', 'resolve'], description: 'CRUD operation. Determines which fields are available.' },
      where: { type: 'object', required: false, templateInjection: true, sources: ['literal', 'params', 'priorSteps', 'config', 'builtins', 'runControllerPayload'], description: 'Filter conditions. Supports MongoDB operators ($gt, $lt, $in, $regex). {{var}} resolves from params+ctx.' },
      select: { type: 'string|string[]', required: false, templateInjection: false, sources: ['literal'], description: 'Fields to return. Dot notation (a.b), exclusion (-field). Note: array format has a runtime bug — use string.' },
      populate: { type: 'string|string[]|object[]', required: false, templateInjection: false, sources: ['literal'], description: "Expand ref fields to full records. Only works on fields with 'ref' in metamodel schema. Formats: 'field', ['f1','f2'], 'parent>child' (2-level), {path, select}. Silent no-op on non-ref fields." },
      sort: { type: 'string|object', required: false, templateInjection: false, sources: ['literal'], description: "'field' (asc), '-field' (desc), or {field: 1|-1}." },
      limit: { type: 'number', required: false, templateInjection: false, sources: ['literal'], description: 'Max records to return. No default (unlimited).' },
      skip: { type: 'number', required: false, templateInjection: false, sources: ['literal'], description: 'Records to skip (pagination).' },
      distinct: { type: 'string', required: false, templateInjection: false, sources: ['literal'], description: 'Return unique values of this field as an array.' },
      id: { type: 'string', required: false, templateInjection: true, sources: ['literal', 'params', 'priorSteps'], description: 'Primary key lookup. Alternative to where for single-record ops.' },
      data: { type: 'object|string|JSONPatch[]', required: false, templateInjection: true, sources: ['literal', 'params', 'priorSteps', 'config', 'builtins', 'runControllerPayload'], description: "Write payload. String '{{stepName}}' passes full prior step output. For patchMany: [{op, path, value}]." },
      vo: { type: 'Record<string, string>', required: false, templateInjection: false, sources: ['literal'], description: 'Value Object mapping {newKey: sourceKey}. Applied after read (find only). Rename fields in output.' },
    },
    output: 'Record | Record[] | number', externalRefs: ['metamodel (via model field)'],
  },
  'meta-model': {
    category: 'model', label: 'Meta Model', description: 'Query a metamodel definition (alias for model-query)',
    fields: '_sameAs:model-query', output: 'MetaModelDefinition', externalRefs: ['metamodel'],
  },
  'meta-model-parameter': {
    category: 'model', label: 'Meta Model (Param)', description: 'Query metamodel where model name comes from params',
    fields: '_sameAs:model-query', output: 'MetaModelDefinition', externalRefs: ['metamodel (dynamic)'],
  },
  'model-records': {
    category: 'model', label: 'Model Records', description: 'Find multiple records (alias for model-query)',
    fields: '_sameAs:model-query', output: 'Record[]', externalRefs: ['metamodel'],
  },
  'model-records-parameter': {
    category: 'model', label: 'Model Records (Param)', description: 'Find records where model comes from params',
    fields: '_sameAs:model-query', output: 'Record[]', externalRefs: ['metamodel (dynamic)'],
  },
  'single-record': {
    category: 'model', label: 'Single Record', description: 'Find one record (alias for model-query/findOne)',
    fields: '_sameAs:model-query', output: 'Record | null', externalRefs: ['metamodel'],
  },
  'list-meta-models': {
    category: 'model', label: 'List Meta Models', description: 'List metamodel definitions (alias for model-query/find)',
    fields: '_sameAs:model-query', output: 'MetaModelDefinition[]', externalRefs: ['metamodel'],
  },
  'logic': {
    category: 'transform', label: 'Logic (JsonLogic)', description: 'Evaluate a JsonLogic expression against accumulated context. Uses {var: "path"} to read values.',
    fields: { value: { type: 'JsonLogicExpression', templateInjection: true, sources: ['literal', 'params', 'priorSteps'], description: 'JsonLogic expression object. Click to see operator categories.' } },
    output: 'any (result of logic evaluation)', externalRefs: [],
  },
  'json-query': {
    category: 'transform', label: 'JSON Query', description: 'Transform data using JsonQuery DSL. Operates on merged params+ctx.',
    fields: { value: { type: 'JsonQueryExpression', templateInjection: true, sources: ['literal', 'params', 'priorSteps'], description: "Pipe-based DSL: ['pipe', ['get','field'], ['filter',...], ['sort',...]]. Caution: top-level context keys can conflict with record field names." } },
    output: 'any (transformed data)', externalRefs: [],
  },
  'query': {
    category: 'composition', label: 'Sub-Query', description: 'Execute another sys_query by name. Returns its full context.',
    fields: { value: { type: 'string', templateInjection: true, sources: ['literal', 'params', 'priorSteps'], description: 'sys_query name. Supports {{var}} for dynamic selection. Referenced query receives current params+ctx.' } },
    output: 'Record<string, any> (full query context)', externalRefs: ['sys_query (by name)'],
  },
  'calculation': {
    category: 'composition', label: 'Calculation', description: 'Execute a sys_calculation by name (linked query + JsonLogic rules)',
    fields: { value: { type: 'string', templateInjection: true, sources: ['literal', 'params', 'priorSteps'], description: 'sys_calculation name. The calculation has its own linked sys_query (by ID) that builds context, then applies JsonLogic rules to compute results.' } },
    output: 'Record<string, any>', externalRefs: ['sys_calculation (by name)', 'sys_query (via calculation.query)'],
  },
  'hashmatch': {
    category: 'composition', label: 'Hash Match', description: 'Multi-dimensional lookup via sys_hash_template',
    fields: { value: { type: 'string', templateInjection: true, sources: ['literal', 'params', 'priorSteps'], description: 'sys_hash_template name. Dimensions come from current context/params. Returns match result with record if found.' } },
    output: '{ matched, record, _hash, totalMatches }', externalRefs: ['sys_hash_template', 'sys_hash_dimension'],
  },
  'rest-service': {
    category: 'external', label: 'REST Service', description: 'Make an HTTP request to an external or internal API',
    fields: {
      service: { type: 'string', required: false, templateInjection: true, sources: ['literal', 'params', 'priorSteps'], description: 'sys_rest_service name. Looks up base_url + headers. Overridable via {NAME}_BASE_URL env var.' },
      endpoint: { type: 'string', required: false, templateInjection: true, sources: ['literal', 'params', 'priorSteps'], description: 'Direct URL. Used instead of service+path.' },
      path: { type: 'string', required: false, templateInjection: true, sources: ['literal', 'params', 'priorSteps'], description: 'Path appended to service base_url.' },
      method: { type: 'enum', required: false, templateInjection: false, sources: ['literal'], options: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'], description: 'HTTP method. Default: GET.' },
      body: { type: 'object|string', required: false, templateInjection: true, sources: ['literal', 'params', 'priorSteps', 'config'], description: 'Request body. Template strings recursively applied.' },
      headers: { type: 'Record<string, string>', required: false, templateInjection: true, sources: ['literal', 'params', 'priorSteps'], description: 'Additional HTTP headers. Merged with service headers. Auth token auto-forwarded.' },
      timeout: { type: 'number', required: false, templateInjection: false, sources: ['literal'], description: 'Request timeout in ms. Default: 30000.' },
    },
    output: '{ status, data, error?, message? }', externalRefs: ['sys_rest_service (optional)', 'external HTTP endpoint'],
  },
  'generate-token': {
    category: 'external', label: 'Generate Token', description: 'Generate a JWT token for a user by ID',
    fields: { value: { type: 'string', templateInjection: true, sources: ['literal', 'params', 'priorSteps'], description: 'User ID to generate token for. Commonly {{record._created_by}} for run_controller context.' } },
    output: 'string (JWT token)', externalRefs: ['user model'],
  },
  'break': {
    category: 'control', label: 'Break', description: 'Conditionally exit the query step loop early',
    fields: { value: { type: 'string|boolean', templateInjection: true, sources: ['literal', 'params', 'priorSteps'], description: "If resolves to true or 'break', exits the step loop. Step must be named 'break'. Typically used with logic to conditionally skip remaining steps." } },
    output: 'boolean (sets ctx.break)', externalRefs: [],
  },
};

export const valueSources: Record<string, ValueSource> = {
  literal: { label: 'Literal Value', description: 'Hardcoded value in the step definition', color: '#6b7280' },
  params: { label: 'Input Parameters', description: ':paramName or {{paramName}}. From HTTP query/body params or input_schema contract.', color: '#3b82f6' },
  priorSteps: { label: 'Prior Step Output', description: '{{stepName.field.nested}}. From context accumulator. Each prior step\'s output stored at ctx[stepName].', color: '#10b981' },
  config: { label: 'Server Config', description: '{{config.key}}. App config: name, version, env, host, port, baseUrl. Sensitive keys excluded.', color: '#f59e0b' },
  builtins: { label: 'Built-in Utilities', description: '{{Math.floor(x)}}, {{Date()}}, {{string.toSpaceCase(x)}}, {{string.toCamelCase(x)}}', color: '#8b5cf6' },
  runControllerPayload: { label: 'Run Controller Payload', description: 'When triggered by metamodel action: {{resource}}, {{action}}, {{record}}, {{before}}, {{atts}}, {{changes}}', color: '#ef4444' },
};

export const templateSyntax = [
  { syntax: ':paramName', description: 'Resolves from params ONLY. :model is special-cased in where/model fields.' },
  { syntax: '{{variable.path}}', description: 'Nunjucks template. Resolves from params + ctx + config + builtins. Supports dot notation, filters.' },
  { syntax: '{var: "path"}', description: 'JsonLogic variable access (logic template only). Resolves from merged params + ctx.' },
];

// Resolve "_sameAs:model-query" references
export function getTemplateFields(templateId: string): Record<string, TemplateField> {
  const tmpl = templateTypes[templateId];
  if (!tmpl) return {};
  if (typeof tmpl.fields === 'string' && tmpl.fields.startsWith('_sameAs:')) {
    const ref = tmpl.fields.replace('_sameAs:', '');
    return getTemplateFields(ref);
  }
  return tmpl.fields as Record<string, TemplateField>;
}

// Group templates by category
export function getTemplatesByCategory(): Record<string, Array<{ id: string; label: string; description: string }>> {
  const groups: Record<string, Array<{ id: string; label: string; description: string }>> = {};
  for (const [id, tmpl] of Object.entries(templateTypes)) {
    if (!groups[tmpl.category]) groups[tmpl.category] = [];
    groups[tmpl.category].push({ id, label: tmpl.label, description: tmpl.description });
  }
  return groups;
}

export const categoryLabels: Record<string, string> = {
  primitive: 'Primitive',
  model: 'Model',
  transform: 'Transform',
  composition: 'Composition',
  external: 'External',
  control: 'Control',
};
