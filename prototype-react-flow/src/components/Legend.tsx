import { valueSources } from '../data/schema';

export function Legend() {
  return (
    <div className="absolute bottom-4 left-4 z-10 bg-gray-900/80 backdrop-blur-sm border border-gray-800 rounded-lg px-4 py-3 max-w-[260px]">
      <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">Value Sources</div>
      <div className="space-y-1.5">
        {Object.entries(valueSources).map(([key, src]) => (
          <div key={key} className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: src.color }} />
            <span className="text-[11px] text-gray-400">{src.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
