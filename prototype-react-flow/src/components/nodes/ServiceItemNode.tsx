import { Handle, Position } from '@xyflow/react';

interface ServiceItemNodeProps {
  data: {
    label: string;
    description?: string;
    fieldType?: string;
    requiredFields?: string[];
    optionalFields?: string[];
  };
}

export function ServiceItemNode({ data }: ServiceItemNodeProps) {
  return (
    <div className="rounded-lg border border-gray-700/60 bg-gray-800/90 shadow-md px-4 py-3 min-w-[280px] max-w-[380px]">
      <Handle type="target" position={Position.Top} className="!bg-gray-500 !border-gray-600 !w-2 !h-2" />
      <div className="flex items-center gap-2 mb-1">
        <span className="text-sm font-mono font-bold text-gray-200">{data.label}</span>
        <span className="text-[10px] font-mono text-gray-500 ml-auto">{data.fieldType}</span>
      </div>
      {data.description && (
        <div className="text-[10px] text-gray-400 leading-relaxed mb-2">{data.description}</div>
      )}
      {data.requiredFields && data.requiredFields.length > 0 && (
        <div className="flex items-center gap-1 mb-1">
          <span className="text-[9px] text-red-400 font-semibold uppercase">Requires:</span>
          <div className="flex flex-wrap gap-1">
            {data.requiredFields.map(f => (
              <span key={f} className="text-[9px] px-1.5 py-0.5 rounded bg-red-900/30 text-red-300 font-mono">{f}</span>
            ))}
          </div>
        </div>
      )}
      {data.optionalFields && data.optionalFields.length > 0 && (
        <div className="flex items-center gap-1">
          <span className="text-[9px] text-gray-500 font-semibold uppercase">Options:</span>
          <div className="flex flex-wrap gap-1">
            {data.optionalFields.map(f => (
              <span key={f} className="text-[9px] px-1.5 py-0.5 rounded bg-gray-800 text-gray-400 font-mono">{f}</span>
            ))}
          </div>
        </div>
      )}
      <Handle type="source" position={Position.Bottom} className="!bg-gray-500 !border-gray-600 !w-2 !h-2" />
    </div>
  );
}
