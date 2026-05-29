export function SelectionOutline({ width, height }: { width: number; height: number }) {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        border: '2px dashed #3b82f6',
        borderRadius: '4px',
        width: `${width}px`,
        height: `${height}px`,
      }}
    />
  );
}