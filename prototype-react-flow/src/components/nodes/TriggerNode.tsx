import { Handle, Position } from '@xyflow/react';

interface TriggerNodeProps {
  data: {
    label: string;
    description?: string;
  };
}

export function TriggerNode({ data }: TriggerNodeProps) {
  return (
    <div className="rounded-xl border border-amber-800/50 bg-gray-900/90 shadow-lg shadow-black/30 px-4 py-3 min-w-[200px] max-w-[260px]">
      <div className="flex items-center gap-2 mb-1.5">
        <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
        <div className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Trigger</div>
      </div>
      <div className="text-sm font-medium text-gray-200">{data.label}</div>
      {data.description && (
        <div className="text-[11px] text-gray-500 leading-relaxed mt-1">{data.description}</div>
      )}
      <Handle type="target" position={Position.Left} className="!bg-amber-500 !border-amber-600 !w-2.5 !h-2.5" />
      <Handle type="source" position={Position.Right} className="!bg-amber-500 !border-amber-600 !w-2.5 !h-2.5" />
    </div>
  );
}
