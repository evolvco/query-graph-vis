import { Handle, Position } from '@xyflow/react';

interface StepsEntryNodeProps {
  data: {
    label: string;
    description?: string;
    expandable?: boolean;
    onClick?: () => void;
  };
}

export function StepsEntryNode({ data }: StepsEntryNodeProps) {
  return (
    <div
      className={`rounded-xl border-2 border-blue-500/60 bg-blue-950/40 shadow-lg shadow-blue-900/20 px-5 py-4 min-w-[280px] max-w-[340px] ${data.expandable ? 'cursor-pointer hover:border-blue-400/80 hover:bg-blue-950/60 transition-all duration-200' : ''}`}
      onClick={data.onClick}
    >
      <Handle type="target" position={Position.Left} className="!bg-blue-500 !border-blue-600 !w-2.5 !h-2.5" />
      <div className="flex items-center justify-between mb-1.5">
        <div className="text-sm font-semibold text-blue-300">{data.label}</div>
        {data.expandable && (
          <div className="text-blue-400 text-xs bg-blue-900/50 px-2 py-0.5 rounded-full">
            Click to explore
          </div>
        )}
      </div>
      {data.description && (
        <div className="text-xs text-gray-400 leading-relaxed">{data.description}</div>
      )}
      <Handle type="source" position={Position.Right} className="!bg-blue-500 !border-blue-600 !w-2.5 !h-2.5" />
    </div>
  );
}
