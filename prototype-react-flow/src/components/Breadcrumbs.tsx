import type { Layer } from '../types';

interface BreadcrumbsProps {
  activeLayer: Layer;
  selectedTemplate: string | null;
  onNavigate: (layer: Layer, template?: string | null) => void;
}

const layerLabels: Record<string, string> = {
  anatomy: 'Query Anatomy',
  steps: 'Step Anatomy',
  templates: 'Template Types',
  templateDetail: 'Template Detail',
};

export function Breadcrumbs({ activeLayer, selectedTemplate, onNavigate }: BreadcrumbsProps) {
  const crumbs: Array<{ label: string; layer: Layer; template?: string | null }> = [
    { label: layerLabels.anatomy, layer: 'anatomy' },
  ];

  if (activeLayer === 'steps' || activeLayer === 'templates' || activeLayer === 'templateDetail') {
    crumbs.push({ label: layerLabels.steps, layer: 'steps' });
  }

  if (activeLayer === 'templates' || activeLayer === 'templateDetail') {
    crumbs.push({ label: layerLabels.templates, layer: 'templates' });
  }

  if (activeLayer === 'templateDetail' && selectedTemplate) {
    crumbs.push({ label: selectedTemplate, layer: 'templateDetail', template: selectedTemplate });
  }

  return (
    <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 bg-gray-900/80 backdrop-blur-sm border border-gray-800 rounded-lg px-3 py-2">
      {crumbs.map((crumb, i) => (
        <span key={crumb.layer + (crumb.template || '')} className="flex items-center gap-1.5">
          {i > 0 && <span className="text-gray-600 text-xs">/</span>}
          {i < crumbs.length - 1 ? (
            <button
              className="text-xs text-gray-400 hover:text-gray-200 transition-colors cursor-pointer"
              onClick={() => onNavigate(crumb.layer, crumb.template)}
            >
              {crumb.label}
            </button>
          ) : (
            <span className="text-xs text-gray-200 font-medium">{crumb.label}</span>
          )}
        </span>
      ))}
    </div>
  );
}
