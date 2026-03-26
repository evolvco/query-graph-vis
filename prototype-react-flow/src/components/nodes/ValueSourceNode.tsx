import { Handle, Position } from '@xyflow/react';

interface ValueSourceNodeProps {
  data: {
    label: string;
    description?: string;
    color: string;
  };
}

export function ValueSourceNode({ data }: ValueSourceNodeProps) {
  return (
    <div
      className="rounded-lg shadow-md px-4 py-3 min-w-[220px] max-w-[280px]"
      style={{
        backgroundColor: data.color + '15',
        borderWidth: 1,
        borderStyle: 'solid',
        borderColor: data.color + '40',
      }}
    >
      <Handle type="target" position={Position.Left} className="!w-2.5 !h-2.5" style={{ background: data.color, borderColor: data.color }} />
      <div className="flex items-center gap-2 mb-1">
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: data.color }} />
        <div className="text-xs font-semibold" style={{ color: data.color }}>{data.label}</div>
      </div>
      {data.description && (
        <div className="text-[10px] text-gray-400 leading-relaxed">{data.description}</div>
      )}
    </div>
  );
}
