import type { NodeTypes } from '@xyflow/react';
import { AnatomyNode } from './AnatomyNode';
import { TriggerNode } from './TriggerNode';
import { StepsEntryNode } from './StepsEntryNode';
import { StepFieldNode } from './StepFieldNode';
import { StepFlowNode, CtxNode, BreakNode, FinalNode } from './StepFlowNode';
import { BackNode } from './BackNode';
import { TitleNode } from './TitleNode';
import { TemplateCategoryNode } from './TemplateCategoryNode';
import { TemplateTypeNode } from './TemplateTypeNode';
import { TemplateDetailHeaderNode } from './TemplateDetailHeaderNode';
import { TemplateFieldNode } from './TemplateFieldNode';
import { ValueSourceNode } from './ValueSourceNode';
import { SyntaxRefNode } from './SyntaxRefNode';
import { ServiceGroupNode } from './ServiceGroupNode';
import { ServiceItemNode } from './ServiceItemNode';
import { OperatorGroupNode } from './OperatorGroupNode';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const nodeTypes: NodeTypes = {
  anatomyNode: AnatomyNode as any,
  triggerNode: TriggerNode as any,
  stepsEntryNode: StepsEntryNode as any,
  stepFieldNode: StepFieldNode as any,
  stepFlowNode: StepFlowNode as any,
  ctxNode: CtxNode as any,
  breakNode: BreakNode as any,
  finalNode: FinalNode as any,
  backNode: BackNode as any,
  titleNode: TitleNode as any,
  templateCategoryNode: TemplateCategoryNode as any,
  templateTypeNode: TemplateTypeNode as any,
  templateDetailHeaderNode: TemplateDetailHeaderNode as any,
  templateFieldNode: TemplateFieldNode as any,
  valueSourceNode: ValueSourceNode as any,
  syntaxRefNode: SyntaxRefNode as any,
  serviceGroupNode: ServiceGroupNode as any,
  serviceItemNode: ServiceItemNode as any,
  operatorGroupNode: OperatorGroupNode as any,
};
