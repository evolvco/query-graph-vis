import Dagre from '@dagrejs/dagre';
import type { Node, Edge } from '@xyflow/react';

interface LayoutOptions {
  direction?: 'LR' | 'TB';
  nodeWidth?: number;
  nodeHeight?: number;
  rankSep?: number;
  nodeSep?: number;
}

export function layoutGraph<N extends Node = Node>(
  nodes: N[],
  edges: Edge[],
  options: LayoutOptions = {},
): { nodes: N[]; edges: Edge[] } {
  const {
    direction = 'LR',
    nodeWidth = 280,
    nodeHeight = 120,
    rankSep = 80,
    nodeSep = 40,
  } = options;

  const g = new Dagre.graphlib.Graph().setDefaultEdgeLabel(() => ({}));
  g.setGraph({
    rankdir: direction,
    ranksep: rankSep,
    nodesep: nodeSep,
    marginx: 40,
    marginy: 40,
  });

  for (const node of nodes) {
    const w = node.measured?.width ?? (node.style?.width as number) ?? nodeWidth;
    const h = node.measured?.height ?? (node.style?.height as number) ?? nodeHeight;
    g.setNode(node.id, { width: w, height: h });
  }

  for (const edge of edges) {
    g.setEdge(edge.source, edge.target);
  }

  Dagre.layout(g);

  const layoutedNodes = nodes.map((node) => {
    const pos = g.node(node.id);
    const w = node.measured?.width ?? (node.style?.width as number) ?? nodeWidth;
    const h = node.measured?.height ?? (node.style?.height as number) ?? nodeHeight;
    return {
      ...node,
      position: {
        x: pos.x - w / 2,
        y: pos.y - h / 2,
      },
    };
  });

  return { nodes: layoutedNodes, edges };
}
