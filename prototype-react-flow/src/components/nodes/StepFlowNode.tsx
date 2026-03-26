import { Handle, Position } from '@xyflow/react';

interface StepFlowNodeProps {
  data: {
    label: string;
  };
}

export function StepFlowNode({ data }: StepFlowNodeProps) {
  return (
    <div className="rounded-lg border border-blue-700/50 bg-blue-950/60 shadow-md px-5 py-3 min-w-[100px] text-center">
      <Handle type="target" position={Position.Left} className="!bg-blue-400 !border-blue-500 !w-2 !h-2" />
      <div className="text-xs font-mono font-medium text-blue-300">{data.label}</div>
      <Handle type="source" position={Position.Right} className="!bg-blue-400 !border-blue-500 !w-2 !h-2" />
      <Handle type="source" position={Position.Bottom} id="bottom" className="!bg-emerald-400 !border-emerald-500 !w-2 !h-2" />
    </div>
  );
}

export function CtxNode({ data }: { data: { label: string; description?: string } }) {
  return (
    <div className="rounded-xl border-2 border-emerald-600/50 bg-emerald-950/30 shadow-lg shadow-emerald-900/20 px-6 py-4 min-w-[260px] text-center">
      <Handle type="target" position={Position.Top} className="!bg-emerald-400 !border-emerald-500 !w-2.5 !h-2.5" />
      <div className="text-sm font-mono font-semibold text-emerald-400 mb-1">{data.label}</div>
      {data.description && (
        <div className="text-[11px] text-gray-400">{data.description}</div>
      )}
      <Handle type="source" position={Position.Bottom} className="!bg-emerald-400 !border-emerald-500 !w-2.5 !h-2.5" />
    </div>
  );
}

export function BreakNode({ data }: { data: { label: string; description?: string } }) {
  return (
    <div className="rounded-lg border border-red-700/50 bg-red-950/30 shadow-md px-4 py-2.5 min-w-[160px] text-center">
      <Handle type="target" position={Position.Left} className="!bg-red-400 !border-red-500 !w-2 !h-2" />
      <div className="text-xs font-mono font-semibold text-red-400">{data.label}</div>
      {data.description && (
        <div className="text-[10px] text-red-300/60 mt-0.5">{data.description}</div>
      )}
    </div>
  );
}

export function FinalNode({ data }: { data: { label: string; description?: string } }) {
  return (
    <div className="rounded-xl border-2 border-blue-500/40 bg-gray-900 shadow-lg px-6 py-4 min-w-[340px] text-center">
      <Handle type="target" position={Position.Top} className="!bg-blue-400 !border-blue-500 !w-2.5 !h-2.5" />
      <div className="text-sm font-semibold text-gray-200 mb-1">{data.label}</div>
      {data.description && (
        <div className="text-[11px] text-gray-400 leading-relaxed">{data.description}</div>
      )}
    </div>
  );
}
