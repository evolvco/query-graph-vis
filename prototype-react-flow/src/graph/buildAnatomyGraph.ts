import type { Edge } from '@xyflow/react';
import type { CustomNode } from '../types';
import { layoutGraph } from '../utils/layout';

export function buildAnatomyNodes(
  onStepsClick: () => void,
): { nodes: CustomNode[]; edges: Edge[] } {
  const nodes: CustomNode[] = [
    // Trigger nodes (left side — things that invoke a sys_query)
    {
      id: 'trigger-run-controller',
      type: 'triggerNode',
      position: { x: 0, y: 0 },
      data: {
        label: 'run_controller',
        description: 'Triggered by metamodel action (create/update/remove). Payload: resource, action, record, before, atts, changes. References query by ID via actions.*.notify.run_controller.',
        nodeType: 'trigger',
      },
    },
    {
      id: 'trigger-schedule',
      type: 'triggerNode',
      position: { x: 0, y: 0 },
      data: {
        label: 'sys_schedule',
        description: 'Fires query on interval (every: "5s") or cron expression. Has stages[] with per-stage controllers. Passes {record: scheduleRecord, message: stageMessage} as params. If query returns {status: "completed"}, schedule completes. References query by ID via controller field.',
        nodeType: 'trigger',
      },
    },
    {
      id: 'trigger-view',
      type: 'triggerNode',
      position: { x: 0, y: 0 },
      data: {
        label: 'sys_view',
        description: 'Drives template rendering. Resolves query, passes context to view template. References query by ID.',
        nodeType: 'trigger',
      },
    },
    {
      id: 'trigger-calc',
      type: 'triggerNode',
      position: { x: 0, y: 0 },
      data: {
        label: 'sys_calculation',
        description: 'Builds context for calculation logic. Runs query first, then applies JsonLogic rules to its output. References query by ID.',
        nodeType: 'trigger',
      },
    },
    {
      id: 'trigger-http',
      type: 'triggerNode',
      position: { x: 0, y: 0 },
      data: {
        label: 'HTTP resolve',
        description: 'POST/GET /api/sys_query/resolve/:name. Params from query string + request body + auth token. Looks up query by name.',
        nodeType: 'trigger',
      },
    },
    // Central sys_query node
    {
      id: 'sys-query',
      type: 'anatomyNode',
      position: { x: 0, y: 0 },
      data: {
        label: 'sys_query',
        description: 'A metadata-driven execution pipeline. An ordered array of named steps that build up a context object.',
        nodeType: 'anatomy',
      },
    },
    // Connected nodes (right side — parts of a sys_query)
    {
      id: 'input-schema',
      type: 'anatomyNode',
      position: { x: 0, y: 0 },
      data: {
        label: 'input_schema',
        description: 'JSON Schema contract defining accepted parameters. Supports type, description, enum, default. Evo extensions: x-meta-model (autocomplete from model), x-option-value (field to use as value). NOT validated server-side (only OpenAPI/UI).',
        nodeType: 'anatomy',
      },
    },
    {
      id: 'output-schema',
      type: 'anatomyNode',
      position: { x: 0, y: 0 },
      data: {
        label: 'output_schema',
        description: 'JSON Schema validating the final output. additionalProperties:false strips extra fields. Validated server-side (returns 400 on failure).',
        nodeType: 'anatomy',
      },
    },
    {
      id: 'params',
      type: 'anatomyNode',
      position: { x: 0, y: 0 },
      data: {
        label: 'params[]',
        description: 'Legacy string array of parameter names. Superseded by input_schema but both used for OpenAPI generation.',
        nodeType: 'anatomy',
      },
    },
    {
      id: 'steps',
      type: 'stepsEntryNode',
      position: { x: 0, y: 0 },
      data: {
        label: 'steps[] (q array)',
        description: 'Ordered pipeline of execution steps. Each step executes sequentially, accumulating results into a shared context dictionary.',
        nodeType: 'anatomy',
        expandable: true,
        onClick: onStepsClick,
      },
    },
  ];

  const edges: Edge[] = [
    // Triggers -> sys_query
    { id: 'e-trig-rc', source: 'trigger-run-controller', target: 'sys-query', type: 'smoothstep', animated: true, style: { stroke: '#ef4444', strokeWidth: 1.5 }, label: 'payload: record, before, changes', labelStyle: { fill: '#ef4444', fontSize: 8 }, labelBgStyle: { fill: '#111827', fillOpacity: 0.9 } },
    { id: 'e-trig-sched', source: 'trigger-schedule', target: 'sys-query', type: 'smoothstep', animated: true, style: { stroke: '#f59e0b', strokeWidth: 1.5 }, label: 'payload: record, message', labelStyle: { fill: '#f59e0b', fontSize: 8 }, labelBgStyle: { fill: '#111827', fillOpacity: 0.9 } },
    { id: 'e-trig-view', source: 'trigger-view', target: 'sys-query', type: 'smoothstep', animated: true, style: { stroke: '#6b7280', strokeWidth: 1.5 } },
    { id: 'e-trig-calc', source: 'trigger-calc', target: 'sys-query', type: 'smoothstep', animated: true, style: { stroke: '#8b5cf6', strokeWidth: 1.5 } },
    { id: 'e-trig-http', source: 'trigger-http', target: 'sys-query', type: 'smoothstep', animated: true, style: { stroke: '#3b82f6', strokeWidth: 1.5 }, label: 'params from HTTP', labelStyle: { fill: '#3b82f6', fontSize: 8 }, labelBgStyle: { fill: '#111827', fillOpacity: 0.9 } },
    // sys_query -> parts
    { id: 'e-sq-input', source: 'sys-query', target: 'input-schema', type: 'smoothstep', style: { stroke: '#4b5563', strokeWidth: 1.5 }, label: 'defines', labelStyle: { fill: '#6b7280', fontSize: 9 }, labelBgStyle: { fill: '#111827', fillOpacity: 0.9 } },
    { id: 'e-sq-output', source: 'sys-query', target: 'output-schema', type: 'smoothstep', style: { stroke: '#4b5563', strokeWidth: 1.5 }, label: 'validates', labelStyle: { fill: '#6b7280', fontSize: 9 }, labelBgStyle: { fill: '#111827', fillOpacity: 0.9 } },
    { id: 'e-sq-params', source: 'sys-query', target: 'params', type: 'smoothstep', style: { stroke: '#4b5563', strokeWidth: 1.5, strokeDasharray: '5,5' }, label: 'legacy', labelStyle: { fill: '#6b7280', fontSize: 9 }, labelBgStyle: { fill: '#111827', fillOpacity: 0.9 } },
    { id: 'e-sq-steps', source: 'sys-query', target: 'steps', type: 'smoothstep', style: { stroke: '#60a5fa', strokeWidth: 3 }, label: 'contains', labelStyle: { fill: '#60a5fa', fontSize: 9 }, labelBgStyle: { fill: '#111827', fillOpacity: 0.9 } },
    // Schedule result feedback
    { id: 'e-query-sched', source: 'sys-query', target: 'trigger-schedule', type: 'smoothstep', style: { stroke: '#f59e0b', strokeWidth: 1, strokeDasharray: '4,4' }, label: '{status:"completed"} → schedule completes', labelStyle: { fill: '#f59e0b', fontSize: 7 }, labelBgStyle: { fill: '#111827', fillOpacity: 0.9 } },
  ];

  return layoutGraph(nodes, edges, { direction: 'LR', nodeWidth: 300, nodeHeight: 100, rankSep: 120, nodeSep: 60 });
}
