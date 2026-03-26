import { Handle, Position } from '@xyflow/react';
import { SOURCE_COLORS } from '../../types';

interface TemplateFieldNodeProps {
  data: {
    label: string;
    description?: string;
    fieldName: string;
    fieldType: string;
    required?: boolean;
    injectable: boolean;
    sources: string[];
  };
}

export function TemplateFieldNode({ data }: TemplateFieldNodeProps) {
  return (
    <div className="rounded-lg border border-gray-700/60 bg-gray-800/90 shadow-md px-4 py-3 min-w-[340px] max-w-[420px]">
      <Handle type="target" position={Position.Top} className="!bg-gray-500 !border-gray-600 !w-2 !h-2" />
      <div className="flex items-center gap-2 mb-1.5">
        {/* Injectable indicator */}
        {data.injectable ? (
          <span title="Injectable (template strings supported)" className="text-yellow-400 text-sm">&#x26A1;</span>
        ) : (
          <span title="Static (no injection)" className="text-gray-500 text-xs">&#x1F512;</span>
        )}
        <span className="text-sm font-mono font-semibold text-gray-200">{data.fieldName}</span>
        {data.required && (
          <span className="text-[9px] font-bold uppercase text-red-400 bg-red-900/30 px-1.5 py-0.5 rounded">req</span>
        )}
        <span className="text-[10px] font-mono text-gray-500 ml-auto">{data.fieldType}</span>
      </div>
      {data.description && (
        <div className="text-[11px] text-gray-400 leading-relaxed mb-2">{data.description}</div>
      )}
      {/* Source dots */}
      <div className="flex items-center gap-1.5 mt-1">
        <span className="text-[9px] text-gray-600 uppercase">Sources:</span>
        {data.sources.map((src) => (
          <span
            key={src}
            className="w-2.5 h-2.5 rounded-full inline-block"
            style={{ backgroundColor: SOURCE_COLORS[src] || '#6b7280' }}
            title={src}
          />
        ))}
      </div>
      <Handle type="source" position={Position.Right} className="!bg-gray-500 !border-gray-600 !w-2 !h-2" />
    </div>
  );
}
