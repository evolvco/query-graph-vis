import type { Edge } from '@xyflow/react';
import type { CustomNode } from '../types';
import { layoutGraph } from '../utils/layout';

export function buildStepsNodes(
  onTemplateClick: () => void,
  onBack: () => void,
): { nodes: CustomNode[]; edges: Edge[] } {
  const nodes: CustomNode[] = [
    // Back button
    {
      id: 'back-to-anatomy',
      type: 'backNode',
      position: { x: 0, y: 0 },
      data: {
        label: 'Back to Query Anatomy',
        nodeType: 'anatomy',
        onClick: onBack,
      } as CustomNode['data'],
    },
    // Step anatomy
    {
      id: 'step-node',
      type: 'anatomyNode',
      position: { x: 0, y: 0 },
      data: {
        label: 'step',
        description: 'Each step in the q array. A single unit of work in the pipeline.',
        nodeType: 'anatomy',
      },
    },
    {
      id: 'step-name',
      type: 'stepFieldNode',
      position: { x: 0, y: 0 },
      data: {
        label: 'name',
        description: 'Output key. Result stored in ctx[name]. Referenced by later steps via {{name}} or {{name.field}}',
        nodeType: 'stepField',
      },
    },
    {
      id: 'step-template',
      type: 'stepsEntryNode',
      position: { x: 0, y: 0 },
      data: {
        label: 'template',
        description: "Determines the step's behavior and value shape. Click to see all template types.",
        nodeType: 'anatomy',
        expandable: true,
        onClick: onTemplateClick,
      },
    },
    {
      id: 'step-value',
      type: 'stepFieldNode',
      position: { x: 0, y: 0 },
      data: {
        label: 'value',
        description: 'Template-dependent. Shape and valid fields determined by the template type.',
        nodeType: 'stepField',
      },
    },
    {
      id: 'step-produces',
      type: 'stepFieldNode',
      position: { x: 0, y: 0 },
      data: {
        label: 'produces: ctx[name]',
        description: 'Step output stored in context dictionary. Available to all subsequent steps.',
        nodeType: 'stepField',
      },
    },
    // Execution flow visualization
    {
      id: 'flow-step1',
      type: 'stepFlowNode',
      position: { x: 0, y: 0 },
      data: { label: 'step 1', nodeType: 'stepFlow' },
    },
    {
      id: 'flow-step2',
      type: 'stepFlowNode',
      position: { x: 0, y: 0 },
      data: { label: 'step 2', nodeType: 'stepFlow' },
    },
    {
      id: 'flow-step3',
      type: 'stepFlowNode',
      position: { x: 0, y: 0 },
      data: { label: 'step 3', nodeType: 'stepFlow' },
    },
    {
      id: 'flow-stepN',
      type: 'stepFlowNode',
      position: { x: 0, y: 0 },
      data: { label: 'step N', nodeType: 'stepFlow' },
    },
    {
      id: 'flow-ctx',
      type: 'ctxNode',
      position: { x: 0, y: 0 },
      data: {
        label: 'ctx accumulator',
        description: 'Shared context dictionary. Each step writes its result here.',
        nodeType: 'stepField',
      },
    },
    {
      id: 'flow-break',
      type: 'breakNode',
      position: { x: 0, y: 0 },
      data: {
        label: 'break',
        description: 'ctx.break === true exits loop. Step must be named "break".',
        nodeType: 'stepField',
      },
    },
    {
      id: 'flow-final',
      type: 'finalNode',
      position: { x: 0, y: 0 },
      data: {
        label: 'Final Assembly',
        description: 'Merge remaining input params into ctx. Validate against output_schema if defined. Return ctx.',
        nodeType: 'stepField',
      },
    },
  ];

  const edges: Edge[] = [
    // Step anatomy
    { id: 'e-step-name', source: 'step-node', target: 'step-name', type: 'smoothstep', style: { stroke: '#4b5563', strokeWidth: 1.5 } },
    { id: 'e-step-tmpl', source: 'step-node', target: 'step-template', type: 'smoothstep', style: { stroke: '#60a5fa', strokeWidth: 2 } },
    { id: 'e-step-val', source: 'step-node', target: 'step-value', type: 'smoothstep', style: { stroke: '#4b5563', strokeWidth: 1.5 } },
    { id: 'e-step-prod', source: 'step-node', target: 'step-produces', type: 'smoothstep', style: { stroke: '#10b981', strokeWidth: 1.5 } },
    // Execution flow
    { id: 'e-f-1-2', source: 'flow-step1', target: 'flow-step2', type: 'smoothstep', animated: true, style: { stroke: '#60a5fa', strokeWidth: 2 } },
    { id: 'e-f-2-3', source: 'flow-step2', target: 'flow-step3', type: 'smoothstep', animated: true, style: { stroke: '#60a5fa', strokeWidth: 2 } },
    { id: 'e-f-3-n', source: 'flow-step3', target: 'flow-stepN', type: 'smoothstep', animated: true, style: { stroke: '#60a5fa', strokeWidth: 2 }, label: '...', labelStyle: { fill: '#6b7280', fontSize: 14 } },
    // Steps -> ctx
    { id: 'e-f-1-ctx', source: 'flow-step1', target: 'flow-ctx', type: 'smoothstep', style: { stroke: '#10b981', strokeWidth: 1, strokeDasharray: '4,4' } },
    { id: 'e-f-2-ctx', source: 'flow-step2', target: 'flow-ctx', type: 'smoothstep', style: { stroke: '#10b981', strokeWidth: 1, strokeDasharray: '4,4' } },
    { id: 'e-f-3-ctx', source: 'flow-step3', target: 'flow-ctx', type: 'smoothstep', style: { stroke: '#10b981', strokeWidth: 1, strokeDasharray: '4,4' } },
    { id: 'e-f-n-ctx', source: 'flow-stepN', target: 'flow-ctx', type: 'smoothstep', style: { stroke: '#10b981', strokeWidth: 1, strokeDasharray: '4,4' } },
    // Break
    { id: 'e-f-break', source: 'flow-stepN', target: 'flow-break', type: 'smoothstep', style: { stroke: '#ef4444', strokeWidth: 1.5, strokeDasharray: '6,4' } },
    // ctx -> final
    { id: 'e-ctx-final', source: 'flow-ctx', target: 'flow-final', type: 'smoothstep', animated: true, style: { stroke: '#60a5fa', strokeWidth: 2 } },
  ];

  return layoutGraph(nodes, edges, { direction: 'LR', nodeWidth: 240, nodeHeight: 80, rankSep: 100, nodeSep: 50 });
}
