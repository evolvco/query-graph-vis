import { useCallback, useMemo, useState } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
  type Node,
  type Edge,
} from '@xyflow/react';
import { nodeTypes } from './components/nodes';
import { Breadcrumbs } from './components/Breadcrumbs';
import { Legend } from './components/Legend';
import { buildAnatomyNodes } from './graph/buildAnatomyGraph';
import { buildStepsNodes } from './graph/buildStepsGraph';
import { buildTemplatesNodes } from './graph/buildTemplatesGraph';
import { buildTemplateDetailNodes } from './graph/buildTemplateDetailGraph';
import type { Layer } from './types';

function App() {
  const [activeLayer, setActiveLayer] = useState<Layer>('anatomy');
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  // Build graph for current layer
  const buildGraph = useCallback((layer: Layer, template: string | null): { nodes: Node[]; edges: Edge[] } => {
    switch (layer) {
      case 'anatomy':
        return buildAnatomyNodes(() => {
          setActiveLayer('steps');
          setSelectedTemplate(null);
        });
      case 'steps':
        return buildStepsNodes(
          () => {
            setActiveLayer('templates');
            setSelectedTemplate(null);
          },
          () => {
            setActiveLayer('anatomy');
            setSelectedTemplate(null);
          },
        );
      case 'templates':
        return buildTemplatesNodes(
          (templateId: string) => {
            setActiveLayer('templateDetail');
            setSelectedTemplate(templateId);
          },
          () => {
            setActiveLayer('steps');
            setSelectedTemplate(null);
          },
        );
      case 'templateDetail':
        return buildTemplateDetailNodes(
          template || 'model-query',
          () => {
            setActiveLayer('templates');
            setSelectedTemplate(null);
          },
        );
      default:
        return { nodes: [], edges: [] };
    }
  }, []);

  const { nodes: initialNodes, edges: initialEdges } = useMemo(
    () => buildGraph(activeLayer, selectedTemplate),
    [activeLayer, selectedTemplate, buildGraph],
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Sync when layer changes
  useMemo(() => {
    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [initialNodes, initialEdges, setNodes, setEdges]);

  const handleNavigate = useCallback((layer: Layer, template?: string | null) => {
    setActiveLayer(layer);
    setSelectedTemplate(template ?? null);
  }, []);

  const showLegend = activeLayer === 'templateDetail';

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.3, maxZoom: 1.2 }}
        minZoom={0.1}
        maxZoom={2}
        proOptions={{ hideAttribution: true }}
        defaultEdgeOptions={{ type: 'smoothstep' }}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#1f2937" />
        <Controls position="bottom-right" />
        <MiniMap
          position="top-right"
          nodeColor={() => '#374151'}
          maskColor="rgba(0,0,0,0.6)"
          pannable
          zoomable
        />
      </ReactFlow>
      <Breadcrumbs
        activeLayer={activeLayer}
        selectedTemplate={selectedTemplate}
        onNavigate={handleNavigate}
      />
      {showLegend && <Legend />}
    </div>
  );
}

export default App;
