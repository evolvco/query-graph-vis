interface BackNodeProps {
  data: {
    label: string;
    onClick?: () => void;
  };
}

export function BackNode({ data }: BackNodeProps) {
  return (
    <button
      className="rounded-lg border border-gray-700 bg-gray-800/90 hover:bg-gray-700/90 px-4 py-2.5 cursor-pointer transition-colors duration-150 flex items-center gap-2"
      onClick={data.onClick}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400">
        <path d="M19 12H5M12 19l-7-7 7-7" />
      </svg>
      <span className="text-xs text-gray-400">{data.label}</span>
    </button>
  );
}
