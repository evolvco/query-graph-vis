import { Handle, Position } from '@xyflow/react';

interface AnatomyNodeProps {
  data: {
    label: string;
    description?: string;
  };
}

export function AnatomyNode({ data }: AnatomyNodeProps) {
  return (
    <div className="rounded-xl border border-gray-700 bg-gray-900 shadow-lg shadow-black/30 px-5 py-4 min-w-[260px] max-w-[320px]">
      <Handle type="target" position={Position.Left} className="!bg-gray-500 !border-gray-600 !w-2.5 !h-2.5" />
      <div className="text-sm font-semibold text-gray-100 mb-1.5">{data.label}</div>
      {data.description && (
        <div className="text-xs text-gray-400 leading-relaxed">{data.description}</div>
      )}
      <Handle type="source" position={Position.Right} className="!bg-gray-500 !border-gray-600 !w-2.5 !h-2.5" />
    </div>
  );
}
