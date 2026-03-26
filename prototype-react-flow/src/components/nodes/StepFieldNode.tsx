import { Handle, Position } from '@xyflow/react';

interface StepFieldNodeProps {
  data: {
    label: string;
    description?: string;
  };
}

export function StepFieldNode({ data }: StepFieldNodeProps) {
  return (
    <div className="rounded-lg border border-gray-700/70 bg-gray-800/80 shadow-md px-4 py-3 min-w-[240px] max-w-[300px]">
      <Handle type="target" position={Position.Left} className="!bg-gray-500 !border-gray-600 !w-2 !h-2" />
      <div className="text-xs font-mono font-semibold text-emerald-400 mb-1">{data.label}</div>
      {data.description && (
        <div className="text-[11px] text-gray-400 leading-relaxed">{data.description}</div>
      )}
      <Handle type="source" position={Position.Right} className="!bg-gray-500 !border-gray-600 !w-2 !h-2" />
    </div>
  );
}
