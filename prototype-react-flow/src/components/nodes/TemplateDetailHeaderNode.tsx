import { Handle, Position } from '@xyflow/react';
import { CATEGORY_COLORS } from '../../types';
import { categoryLabels } from '../../data/schema';

interface TemplateDetailHeaderNodeProps {
  data: {
    label: string;
    description?: string;
    category?: string;
    output?: string;
    externalRefs?: string[];
  };
}

export function TemplateDetailHeaderNode({ data }: TemplateDetailHeaderNodeProps) {
  const colors = CATEGORY_COLORS[data.category || 'primitive'] || CATEGORY_COLORS.primitive;

  return (
    <div
      className="rounded-xl shadow-lg min-w-[360px] max-w-[440px] overflow-hidden"
      style={{
        borderWidth: 2,
        borderStyle: 'solid',
        borderColor: colors.border,
      }}
    >
      {/* Header bar */}
      <div className="px-5 py-2" style={{ backgroundColor: colors.header + '30' }}>
        <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: colors.header }}>
          {categoryLabels[data.category || ''] || data.category}
        </div>
      </div>
      {/* Body */}
      <div className="px-5 py-4" style={{ backgroundColor: colors.bg }}>
        <div className="text-base font-bold mb-2" style={{ color: colors.text }}>{data.label}</div>
        {data.description && (
          <div className="text-xs leading-relaxed mb-3" style={{ color: colors.text + 'cc' }}>{data.description}</div>
        )}
        {data.output && (
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-semibold uppercase text-gray-500">Output:</span>
            <span className="text-xs font-mono" style={{ color: colors.text }}>{data.output}</span>
          </div>
        )}
        {data.externalRefs && data.externalRefs.length > 0 && (
          <div className="flex items-start gap-2 mt-1">
            <span className="text-[10px] font-semibold uppercase text-gray-500 shrink-0">Refs:</span>
            <div className="flex flex-wrap gap-1">
              {data.externalRefs.map((ref, i) => (
                <span key={i} className="text-[10px] px-1.5 py-0.5 rounded bg-gray-800 text-gray-400">{ref}</span>
              ))}
            </div>
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} className="!w-3 !h-3" style={{ background: colors.border, borderColor: colors.header }} />
    </div>
  );
}
