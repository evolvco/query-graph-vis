import { Handle, Position } from '@xyflow/react';

interface Operator {
  name: string;
  description: string;
  example: string;
}

interface OperatorGroupNodeProps {
  data: {
    label: string;
    groupColor?: string;
    operators?: Operator[];
  };
}

export function OperatorGroupNode({ data }: OperatorGroupNodeProps) {
  const color = data.groupColor || '#6b7280';
  return (
    <div
      className="rounded-lg shadow-md px-3 py-3 min-w-[190px] max-w-[220px]"
      style={{
        backgroundColor: color + '12',
        borderWidth: 2,
        borderStyle: 'solid',
        borderColor: color + '50',
      }}
    >
      <Handle type="target" position={Position.Top} className="!bg-gray-500 !border-gray-600 !w-2 !h-2" />
      <div className="text-xs font-bold mb-2" style={{ color }}>{data.label}</div>
      {data.operators && (
        <div className="space-y-1">
          {data.operators.map(op => (
            <div key={op.name} className="group">
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-mono font-semibold text-gray-300">{op.name}</span>
                <span className="text-[9px] text-gray-500 truncate">{op.description}</span>
              </div>
              {op.example && (
                <div className="text-[9px] font-mono text-gray-600 pl-2 truncate">{op.example}</div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
