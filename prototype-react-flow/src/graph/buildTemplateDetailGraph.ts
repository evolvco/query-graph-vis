import type { Edge } from '@xyflow/react';
import type { CustomNode } from '../types';
import { templateTypes, getTemplateFields, valueSources, modelServices, logicOperatorGroups } from '../data/schema';
import { CATEGORY_COLORS, SOURCE_COLORS } from '../types';
import { layoutGraph } from '../utils/layout';

export function buildTemplateDetailNodes(
  templateId: string,
  onBack: () => void,
): { nodes: CustomNode[]; edges: Edge[] } {
  const tmpl = templateTypes[templateId];
  if (!tmpl) return { nodes: [], edges: [] };

  const colors = CATEGORY_COLORS[tmpl.category] || CATEGORY_COLORS.primitive;

  // Model-query and its aliases get the deep taxonomy
  if (templateId === 'model-query' || (typeof tmpl.fields === 'string' && tmpl.fields.startsWith('_sameAs:model-query'))) {
    return buildModelQueryDetail(templateId, tmpl, colors, onBack);
  }

  // Logic gets operator taxonomy
  if (templateId === 'logic') {
    return buildLogicDetail(tmpl, colors, onBack);
  }

  // All other templates get the standard flat view
  return buildStandardDetail(templateId, tmpl, colors, onBack);
}

// ============================================================
// MODEL-QUERY DEEP TAXONOMY
// ============================================================

function buildModelQueryDetail(
  templateId: string,
  tmpl: typeof templateTypes[string],
  colors: typeof CATEGORY_COLORS[string],
  onBack: () => void,
): { nodes: CustomNode[]; edges: Edge[] } {
  const nodes: CustomNode[] = [];
  const edges: Edge[] = [];
  const fields = getTemplateFields(templateId);

  // Back button
  nodes.push(makeBackNode(onBack));

  // Header
  nodes.push({
    id: 'detail-header',
    type: 'templateDetailHeaderNode',
    position: { x: 250, y: 0 },
    data: {
      label: tmpl.label,
      description: tmpl.description,
      nodeType: 'anatomy',
      category: tmpl.category,
      output: tmpl.output,
      externalRefs: tmpl.externalRefs,
    } as CustomNode['data'],
  });

  // ---- MODEL field (always required, links to metamodel) ----
  const modelField = fields['model'];
  nodes.push({
    id: 'field-model',
    type: 'templateFieldNode',
    position: { x: 100, y: 140 },
    data: {
      label: 'model',
      description: modelField.description,
      nodeType: 'templateField',
      fieldName: 'model',
      fieldType: modelField.type,
      required: true,
      injectable: modelField.templateInjection,
      sources: modelField.sources,
    },
  });
  edges.push(makeEdge('detail-header', 'field-model', colors.border));

  // Metamodel external ref
  nodes.push({
    id: 'ext-metamodel',
    type: 'valueSourceNode',
    position: { x: -150, y: 140 },
    data: {
      label: 'Metamodel Definition',
      description: 'The model name must match a metamodel registered in the system. Metamodel schema determines which fields exist, which have ref (for populate), and field types.',
      nodeType: 'valueSource',
      sourceKey: 'metamodel',
      color: '#3b82f6',
    },
  });
  edges.push({
    id: 'e-model-metamodel',
    source: 'field-model',
    target: 'ext-metamodel',
    type: 'smoothstep',
    style: { stroke: '#3b82f6', strokeWidth: 1.5, strokeDasharray: '6 3' },
    label: 'references',
    labelStyle: { fill: '#3b82f6', fontSize: 9 },
    labelBgStyle: { fill: '#111827', fillOpacity: 0.9 },
  });

  // ---- SERVICE field (branches into read/write) ----
  nodes.push({
    id: 'field-service',
    type: 'serviceGroupNode',
    position: { x: 450, y: 140 },
    data: {
      label: 'service',
      description: 'Determines the operation type. Read services return data, write services mutate records.',
      nodeType: 'templateField',
      fieldName: 'service',
      fieldType: 'enum',
      required: true,
      injectable: false,
      sources: ['literal'],
    },
  });
  edges.push(makeEdge('detail-header', 'field-service', colors.border));

  // ---- READ SERVICES GROUP ----
  let readY = 280;
  nodes.push({
    id: 'group-read',
    type: 'serviceGroupNode',
    position: { x: 250, y: readY },
    data: {
      label: 'Read Services',
      description: 'Query data from the model without mutation',
      nodeType: 'templateField',
      fieldName: 'read',
      fieldType: 'group',
      required: false,
      injectable: false,
      sources: [],
      isGroup: true,
      groupColor: '#10b981',
    },
  });
  edges.push({
    id: 'e-service-read',
    source: 'field-service',
    target: 'group-read',
    type: 'smoothstep',
    style: { stroke: '#10b981', strokeWidth: 2 },
    label: 'read',
    labelStyle: { fill: '#10b981', fontSize: 10 },
    labelBgStyle: { fill: '#111827', fillOpacity: 0.9 },
  });

  // Individual read services
  readY += 100;
  for (const [svcId, svc] of Object.entries(modelServices.read.services)) {
    const nId = `svc-${svcId}`;
    nodes.push({
      id: nId,
      type: 'serviceItemNode',
      position: { x: 180, y: readY },
      data: {
        label: svc.label,
        description: svc.description,
        nodeType: 'templateField',
        fieldName: svcId,
        fieldType: svc.outputType,
        required: false,
        injectable: false,
        sources: [],
        requiredFields: svc.requiredFields,
        optionalFields: svc.optionalFields,
      },
    });
    edges.push(makeEdge('group-read', nId, '#10b981'));
    readY += 90;
  }

  // ---- READ OPTION FIELDS (branching from read group) ----
  const readFields = ['select', 'populate', 'sort', 'limit', 'skip', 'distinct', 'vo'];
  let readOptY = 280;
  nodes.push({
    id: 'group-read-options',
    type: 'serviceGroupNode',
    position: { x: -50, y: readOptY },
    data: {
      label: 'Result Shaping Options',
      description: 'Control what data comes back and how it\'s structured',
      nodeType: 'templateField',
      fieldName: 'shaping',
      fieldType: 'group',
      required: false,
      injectable: false,
      sources: [],
      isGroup: true,
      groupColor: '#06b6d4',
    },
  });
  edges.push({
    id: 'e-read-options',
    source: 'group-read',
    target: 'group-read-options',
    type: 'smoothstep',
    style: { stroke: '#06b6d4', strokeWidth: 1.5, strokeDasharray: '4 4' },
    label: 'optional fields',
    labelStyle: { fill: '#06b6d4', fontSize: 9 },
    labelBgStyle: { fill: '#111827', fillOpacity: 0.9 },
  });

  readOptY += 100;
  for (const fieldName of readFields) {
    const field = fields[fieldName];
    if (!field) continue;
    const fId = `field-${fieldName}`;
    nodes.push({
      id: fId,
      type: 'templateFieldNode',
      position: { x: -100, y: readOptY },
      data: {
        label: fieldName,
        description: field.description,
        nodeType: 'templateField',
        fieldName,
        fieldType: field.type,
        required: field.required,
        injectable: field.templateInjection,
        sources: field.sources,
      },
    });
    edges.push(makeEdge('group-read-options', fId, '#06b6d4'));
    readOptY += 100;
  }

  // ---- WRITE SERVICES GROUP ----
  let writeY = 280;
  nodes.push({
    id: 'group-write',
    type: 'serviceGroupNode',
    position: { x: 650, y: writeY },
    data: {
      label: 'Write Services',
      description: 'Create, update, or delete records',
      nodeType: 'templateField',
      fieldName: 'write',
      fieldType: 'group',
      required: false,
      injectable: false,
      sources: [],
      isGroup: true,
      groupColor: '#f97316',
    },
  });
  edges.push({
    id: 'e-service-write',
    source: 'field-service',
    target: 'group-write',
    type: 'smoothstep',
    style: { stroke: '#f97316', strokeWidth: 2 },
    label: 'write',
    labelStyle: { fill: '#f97316', fontSize: 10 },
    labelBgStyle: { fill: '#111827', fillOpacity: 0.9 },
  });

  // Individual write services
  writeY += 100;
  for (const [svcId, svc] of Object.entries(modelServices.write.services)) {
    const nId = `svc-${svcId}`;
    nodes.push({
      id: nId,
      type: 'serviceItemNode',
      position: { x: 600, y: writeY },
      data: {
        label: svc.label,
        description: svc.description,
        nodeType: 'templateField',
        fieldName: svcId,
        fieldType: svc.outputType,
        required: false,
        injectable: false,
        sources: [],
        requiredFields: svc.requiredFields,
        optionalFields: svc.optionalFields,
      },
    });
    edges.push(makeEdge('group-write', nId, '#f97316'));
    writeY += 90;
  }

  // ---- WRITE OPTION FIELDS (data, where, id) ----
  let writeOptY = 280;
  nodes.push({
    id: 'group-write-options',
    type: 'serviceGroupNode',
    position: { x: 900, y: writeOptY },
    data: {
      label: 'Mutation Fields',
      description: 'Data payload and record identification for write operations',
      nodeType: 'templateField',
      fieldName: 'mutation',
      fieldType: 'group',
      required: false,
      injectable: false,
      sources: [],
      isGroup: true,
      groupColor: '#ef4444',
    },
  });
  edges.push({
    id: 'e-write-options',
    source: 'group-write',
    target: 'group-write-options',
    type: 'smoothstep',
    style: { stroke: '#ef4444', strokeWidth: 1.5, strokeDasharray: '4 4' },
    label: 'required fields',
    labelStyle: { fill: '#ef4444', fontSize: 9 },
    labelBgStyle: { fill: '#111827', fillOpacity: 0.9 },
  });

  writeOptY += 100;
  for (const fieldName of ['data', 'where', 'id']) {
    const field = fields[fieldName];
    if (!field) continue;
    const fId = `field-write-${fieldName}`;
    nodes.push({
      id: fId,
      type: 'templateFieldNode',
      position: { x: 880, y: writeOptY },
      data: {
        label: fieldName,
        description: field.description,
        nodeType: 'templateField',
        fieldName,
        fieldType: field.type,
        required: fieldName === 'data',
        injectable: field.templateInjection,
        sources: field.sources,
      },
    });
    edges.push(makeEdge('group-write-options', fId, '#ef4444'));
    writeOptY += 110;
  }

  // ---- VALUE SOURCES ----
  addValueSources(nodes, edges, fields, 0, 0);

  return layoutGraph(nodes, edges, { direction: 'LR', nodeWidth: 300, nodeHeight: 90, rankSep: 100, nodeSep: 40 });
}

// ============================================================
// LOGIC OPERATOR TAXONOMY
// ============================================================

function buildLogicDetail(
  tmpl: typeof templateTypes[string],
  colors: typeof CATEGORY_COLORS[string],
  onBack: () => void,
): { nodes: CustomNode[]; edges: Edge[] } {
  const nodes: CustomNode[] = [];
  const edges: Edge[] = [];

  // Back button
  nodes.push(makeBackNode(onBack));

  // Header
  nodes.push({
    id: 'detail-header',
    type: 'templateDetailHeaderNode',
    position: { x: 200, y: 0 },
    data: {
      label: tmpl.label,
      description: tmpl.description,
      nodeType: 'anatomy',
      category: tmpl.category,
      output: tmpl.output,
      externalRefs: tmpl.externalRefs,
    } as CustomNode['data'],
  });

  // Value field
  nodes.push({
    id: 'field-value',
    type: 'templateFieldNode',
    position: { x: 200, y: 140 },
    data: {
      label: 'value',
      description: 'A JsonLogic expression object. Uses {var: "path"} to read from context. Supports nested expressions.',
      nodeType: 'templateField',
      fieldName: 'value',
      fieldType: 'JsonLogicExpression',
      required: true,
      injectable: true,
      sources: ['literal', 'params', 'priorSteps'],
    },
  });
  edges.push(makeEdge('detail-header', 'field-value', colors.border));

  // Operator category groups
  const groupEntries = Object.entries(logicOperatorGroups);
  let xOffset = -200;

  for (const [groupId, group] of groupEntries) {
    const gId = `op-group-${groupId}`;
    nodes.push({
      id: gId,
      type: 'operatorGroupNode',
      position: { x: xOffset, y: 310 },
      data: {
        label: group.label,
        description: '',
        nodeType: 'templateField',
        fieldName: groupId,
        fieldType: 'group',
        required: false,
        injectable: false,
        sources: [],
        operators: group.operators,
        groupColor: group.color,
      },
    });
    edges.push({
      id: `e-value-${gId}`,
      source: 'field-value',
      target: gId,
      type: 'smoothstep',
      style: { stroke: group.color, strokeWidth: 1.5 },
    });
    xOffset += 220;
  }

  // Value sources
  addValueSources(nodes, edges, getTemplateFields('logic'), 0, 0);

  // Syntax ref
  nodes.push({
    id: 'syntax-ref',
    type: 'syntaxRefNode',
    position: { x: 0, y: 0 },
    data: {
      label: 'JsonLogic Syntax',
      nodeType: 'anatomy',
      description: '{var: "path"} reads from context. Nested expressions compose: {"if": [{">":[{var:"x"}, 5]}, "big", "small"]}',
    } as CustomNode['data'],
  });

  return layoutGraph(nodes, edges, { direction: 'TB', nodeWidth: 200, nodeHeight: 80, rankSep: 80, nodeSep: 30 });
}

// ============================================================
// STANDARD FLAT DETAIL (all other templates)
// ============================================================

function buildStandardDetail(
  templateId: string,
  tmpl: typeof templateTypes[string],
  colors: typeof CATEGORY_COLORS[string],
  onBack: () => void,
): { nodes: CustomNode[]; edges: Edge[] } {
  const nodes: CustomNode[] = [];
  const edges: Edge[] = [];
  const fields = getTemplateFields(templateId);

  // Back button
  nodes.push(makeBackNode(onBack));

  // Header
  nodes.push({
    id: 'detail-header',
    type: 'templateDetailHeaderNode',
    position: { x: 200, y: 0 },
    data: {
      label: tmpl.label,
      description: tmpl.description,
      nodeType: 'anatomy',
      category: tmpl.category,
      output: tmpl.output,
      externalRefs: tmpl.externalRefs,
    } as CustomNode['data'],
  });

  // Field nodes
  const fieldEntries = Object.entries(fields);
  for (let i = 0; i < fieldEntries.length; i++) {
    const [name, field] = fieldEntries[i];
    const fId = `field-${name}`;
    nodes.push({
      id: fId,
      type: 'templateFieldNode',
      position: { x: 200, y: 140 + i * 110 },
      data: {
        label: name,
        description: field.description,
        nodeType: 'templateField',
        fieldName: name,
        fieldType: field.type,
        required: field.required,
        injectable: field.templateInjection,
        sources: field.sources,
      },
    });
    edges.push(makeEdge('detail-header', fId, colors.border));
  }

  // Value sources
  addValueSources(nodes, edges, fields, 0, 0);

  // Syntax ref
  nodes.push({
    id: 'syntax-ref',
    type: 'syntaxRefNode',
    position: { x: 0, y: 0 },
    data: { label: 'Template String Syntax', nodeType: 'anatomy' } as CustomNode['data'],
  });

  return layoutGraph(nodes, edges, { direction: 'LR', nodeWidth: 300, nodeHeight: 90, rankSep: 100, nodeSep: 40 });
}

// ============================================================
// HELPERS
// ============================================================

function makeBackNode(onBack: () => void): CustomNode {
  return {
    id: 'back-to-templates',
    type: 'backNode',
    position: { x: 0, y: 0 },
    data: {
      label: 'Back to Template Types',
      nodeType: 'anatomy',
      onClick: onBack,
    } as CustomNode['data'],
  };
}

function makeEdge(source: string, target: string, color: string): Edge {
  return {
    id: `e-${source}-${target}`,
    source,
    target,
    type: 'smoothstep',
    style: { stroke: color, strokeWidth: 1.5 },
  };
}

function addValueSources(
  nodes: CustomNode[],
  edges: Edge[],
  fields: Record<string, { sources: string[]; templateInjection: boolean }>,
  startX: number,
  startY: number,
) {
  const usedSources = new Set<string>();
  for (const field of Object.values(fields)) {
    for (const src of field.sources) usedSources.add(src);
  }

  const sourceEntries = Array.from(usedSources);
  for (let i = 0; i < sourceEntries.length; i++) {
    const srcKey = sourceEntries[i];
    const src = valueSources[srcKey];
    if (!src) continue;

    const sId = `source-${srcKey}`;
    nodes.push({
      id: sId,
      type: 'valueSourceNode',
      position: { x: startX, y: startY + i * 95 },
      data: {
        label: src.label,
        description: src.description,
        nodeType: 'valueSource',
        sourceKey: srcKey,
        color: src.color,
      },
    });

    // Connect injectable fields to their sources
    for (const [name, field] of Object.entries(fields)) {
      if (field.templateInjection && field.sources.includes(srcKey)) {
        const fieldId = nodes.find(n => n.id === `field-${name}`) ? `field-${name}` :
          nodes.find(n => n.id === `field-write-${name}`) ? `field-write-${name}` : null;
        if (fieldId) {
          edges.push({
            id: `e-src-${name}-${srcKey}`,
            source: fieldId,
            target: sId,
            type: 'smoothstep',
            style: {
              stroke: SOURCE_COLORS[srcKey] || '#4b5563',
              strokeWidth: 1,
              strokeDasharray: '4,4',
              opacity: 0.5,
            },
          });
        }
      }
    }
  }
}
