interface TitleNodeProps {
  data: {
    label: string;
    description?: string;
  };
}

export function TitleNode({ data }: TitleNodeProps) {
  return (
    <div className="px-2 py-2 max-w-[500px]">
      <div className="text-lg font-bold text-gray-100 mb-1">{data.label}</div>
      {data.description && (
        <div className="text-xs text-gray-500 leading-relaxed">{data.description}</div>
      )}
    </div>
  );
}
