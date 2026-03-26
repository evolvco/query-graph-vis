import { Handle, Position } from '@xyflow/react';

interface ServiceGroupNodeProps {
  data: {
    label: string;
    description?: string;
    isGroup?: boolean;
    groupColor?: string;
  };
}

export function ServiceGroupNode({ data }: ServiceGroupNodeProps) {
  const color = data.groupColor || '#6b7280';
  return (
    <div
      className="rounded-lg shadow-md px-4 py-3 min-w-[220px] max-w-[300px]"
      style={{
        backgroundColor: color + '15',
        borderWidth: 2,
        borderStyle: 'solid',
        borderColor: color + '60',
      }}
    >
      <Handle type="target" position={Position.Top} className="!bg-gray-500 !border-gray-600 !w-2 !h-2" />
      <div className="text-sm font-bold" style={{ color }}>{data.label}</div>
      {data.description && (
        <div className="text-[10px] mt-1 leading-relaxed" style={{ color: color + 'bb' }}>{data.description}</div>
      )}
      <Handle type="source" position={Position.Bottom} className="!bg-gray-500 !border-gray-600 !w-2 !h-2" />
    </div>
  );
}
