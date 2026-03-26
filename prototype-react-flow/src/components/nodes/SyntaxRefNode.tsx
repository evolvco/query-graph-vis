import { templateSyntax } from '../../data/schema';

export function SyntaxRefNode() {
  return (
    <div className="rounded-xl border border-gray-700/50 bg-gray-900/80 shadow-lg px-5 py-4 min-w-[280px] max-w-[340px]">
      <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Template String Syntax</div>
      <div className="space-y-2.5">
        {templateSyntax.map((item, i) => (
          <div key={i}>
            <code className="text-xs font-mono text-blue-300 bg-blue-950/50 px-1.5 py-0.5 rounded">{item.syntax}</code>
            <div className="text-[10px] text-gray-500 mt-0.5 leading-relaxed">{item.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
