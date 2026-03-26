import { Handle, Position } from '@xyflow/react';
import { CATEGORY_COLORS } from '../../types';

interface TemplateTypeNodeProps {
  data: {
    label: string;
    description?: string;
    category?: string;
    expandable?: boolean;
    onClick?: () => void;
  };
}

export function TemplateTypeNode({ data }: TemplateTypeNodeProps) {
  const colors = CATEGORY_COLORS[data.category || 'primitive'] || CATEGORY_COLORS.primitive;

  return (
    <div
      className={`rounded-lg shadow-md px-4 py-3 min-w-[220px] max-w-[300px] ${data.expandable ? 'cursor-pointer hover:brightness-125 transition-all duration-150' : ''}`}
      style={{
        backgroundColor: colors.bg,
        borderWidth: 1,
        borderStyle: 'solid',
        borderColor: colors.border + '80',
      }}
      onClick={data.onClick}
    >
      <Handle type="target" position={Position.Left} className="!w-2 !h-2" style={{ background: colors.border, borderColor: colors.header }} />
      <div className="flex items-center justify-between">
        <div className="text-sm font-medium" style={{ color: colors.text }}>{data.label}</div>
        {data.expandable && (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={colors.text} strokeWidth="2">
            <path d="M9 18l6-6-6-6" />
          </svg>
        )}
      </div>
      {data.description && (
        <div className="text-[10px] mt-1 leading-relaxed" style={{ color: colors.text + '99' }}>
          {data.description}
        </div>
      )}
      <Handle type="source" position={Position.Right} className="!w-2 !h-2" style={{ background: colors.border, borderColor: colors.header }} />
    </div>
  );
}
