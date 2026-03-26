import type { Edge } from '@xyflow/react';
import type { CustomNode } from '../types';
import { getTemplatesByCategory, categoryLabels } from '../data/schema';
import { CATEGORY_COLORS } from '../types';
import { layoutGraph } from '../utils/layout';

export function buildTemplatesNodes(
  onTemplateClick: (templateId: string) => void,
  onBack: () => void,
): { nodes: CustomNode[]; edges: Edge[] } {
  const nodes: CustomNode[] = [];
  const edges: Edge[] = [];
  const grouped = getTemplatesByCategory();

  // Back button
  nodes.push({
    id: 'back-to-steps',
    type: 'backNode',
    position: { x: 0, y: 0 },
    data: {
      label: 'Back to Step Anatomy',
      nodeType: 'anatomy',
      onClick: onBack,
    } as CustomNode['data'],
  });

  // Title
  nodes.push({
    id: 'templates-title',
    type: 'titleNode',
    position: { x: 200, y: 0 },
    data: {
      label: 'Template Types',
      description: 'The template field determines step behavior. Each type has a different value shape.',
      nodeType: 'anatomy',
    },
  });

  const categoryOrder = ['primitive', 'model', 'transform', 'composition', 'external', 'control'];
  let yOffset = 100;

  for (const category of categoryOrder) {
    const templates = grouped[category];
    if (!templates) continue;

    const catId = `cat-${category}`;
    nodes.push({
      id: catId,
      type: 'templateCategoryNode',
      position: { x: 80, y: yOffset },
      data: {
        label: categoryLabels[category] || category,
        nodeType: 'templateCategory',
        category,
        templates: templates.map(t => ({ id: t.id, label: t.label })),
        onTemplateClick,
      },
    });

    // Template nodes for this category
    for (let i = 0; i < templates.length; i++) {
      const t = templates[i];
      const tId = `tmpl-${t.id}`;
      nodes.push({
        id: tId,
        type: 'templateTypeNode',
        position: { x: 380, y: yOffset + i * 70 },
        data: {
          label: t.label,
          description: t.description,
          nodeType: 'anatomy',
          expandable: true,
          onClick: () => onTemplateClick(t.id),
          category,
        } as CustomNode['data'],
      });
      edges.push({
        id: `e-${catId}-${tId}`,
        source: catId,
        target: tId,
        type: 'smoothstep',
        style: { stroke: CATEGORY_COLORS[category]?.border || '#4b5563', strokeWidth: 1.5 },
      });
    }

    yOffset += Math.max(templates.length * 70, 80) + 30;
  }

  return layoutGraph(nodes, edges, { direction: 'LR', nodeWidth: 260, nodeHeight: 70, rankSep: 100, nodeSep: 30 });
}
