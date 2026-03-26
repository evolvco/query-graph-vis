import { Handle, Position } from '@xyflow/react';
import { CATEGORY_COLORS } from '../../types';

interface TemplateCategoryNodeProps {
  data: {
    label: string;
    category: string;
  };
}

export function TemplateCategoryNode({ data }: TemplateCategoryNodeProps) {
  const colors = CATEGORY_COLORS[data.category] || CATEGORY_COLORS.primitive;

  return (
    <div
      className="rounded-xl shadow-lg px-5 py-3 min-w-[160px]"
      style={{
        backgroundColor: colors.bg,
        borderWidth: 2,
        borderStyle: 'solid',
        borderColor: colors.border,
      }}
    >
      <Handle type="target" position={Position.Left} className="!bg-gray-500 !border-gray-600 !w-2 !h-2" />
      <div
        className="text-xs font-bold uppercase tracking-wider"
        style={{ color: colors.header }}
      >
        {data.label}
      </div>
      <Handle type="source" position={Position.Right} className="!w-2.5 !h-2.5" style={{ background: colors.border, borderColor: colors.header }} />
    </div>
  );
}
