import type { Node, Edge } from '@xyflow/react';

// Layer tracking
export type Layer = 'anatomy' | 'steps' | 'templates' | 'templateDetail' | 'valueSources';

export interface AppState {
  activeLayer: Layer;
  expandedSteps: boolean;
  expandedTemplates: boolean;
  selectedTemplate: string | null;
  showValueSources: boolean;
}

// Category colors for template types
export const CATEGORY_COLORS: Record<string, { bg: string; border: string; text: string; header: string }> = {
  primitive: { bg: '#1f2937', border: '#4b5563', text: '#9ca3af', header: '#6b7280' },
  model: { bg: '#172554', border: '#1e40af', text: '#93c5fd', header: '#3b82f6' },
  transform: { bg: '#2e1065', border: '#7c3aed', text: '#c4b5fd', header: '#8b5cf6' },
  composition: { bg: '#052e16', border: '#15803d', text: '#86efac', header: '#22c55e' },
  external: { bg: '#431407', border: '#c2410c', text: '#fdba74', header: '#f97316' },
  control: { bg: '#450a0a', border: '#dc2626', text: '#fca5a5', header: '#ef4444' },
};

// Source colors
export const SOURCE_COLORS: Record<string, string> = {
  literal: '#6b7280',
  params: '#3b82f6',
  priorSteps: '#10b981',
  config: '#f59e0b',
  builtins: '#8b5cf6',
  runControllerPayload: '#ef4444',
};

// Node data types
export interface BaseNodeData {
  label: string;
  description?: string;
  [key: string]: unknown;
}

export interface AnatomyNodeData extends BaseNodeData {
  nodeType: 'anatomy';
  expandable?: boolean;
  onClick?: () => void;
}

export interface TriggerNodeData extends BaseNodeData {
  nodeType: 'trigger';
}

export interface StepFieldNodeData extends BaseNodeData {
  nodeType: 'stepField';
}

export interface TemplateCategoryNodeData extends BaseNodeData {
  nodeType: 'templateCategory';
  category: string;
  templates: Array<{ id: string; label: string }>;
  onTemplateClick?: (templateId: string) => void;
}

export interface TemplateFieldNodeData extends BaseNodeData {
  nodeType: 'templateField';
  fieldName: string;
  fieldType: string;
  required?: boolean;
  injectable: boolean;
  sources: string[];
}

export interface ValueSourceNodeData extends BaseNodeData {
  nodeType: 'valueSource';
  sourceKey: string;
  color: string;
}

export interface StepFlowNodeData extends BaseNodeData {
  nodeType: 'stepFlow';
}

export interface GroupNodeData extends BaseNodeData {
  nodeType: 'group';
}

export type CustomNodeData =
  | AnatomyNodeData
  | TriggerNodeData
  | StepFieldNodeData
  | TemplateCategoryNodeData
  | TemplateFieldNodeData
  | ValueSourceNodeData
  | StepFlowNodeData
  | GroupNodeData;

export type CustomNode = Node<CustomNodeData>;
export type CustomEdge = Edge;
