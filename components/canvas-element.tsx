import { useState, useRef } from 'react';
import { ResizeHandle } from './resize-handle';
import { SelectionOutline } from './selection-outline';

interface CanvasElementProps {
  element: {
    id: string;
    type: string;
    x: number;
    y: number;
    width: number;
    height: number;
    styles: Record<string, any>;
    children: any[];
  };
  isActive: boolean;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onDeselect: () => void;
  onDelete: (id: string) => void;
}

export function CanvasElement({
  element,
  isActive,
  isSelected,
  onSelect,
  onDeselect,
  onDelete,
}: CanvasElementProps) {
  const [isResizing, setIsResizing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: MouseEvent) => {
    e.stopPropagation();
    onSelect(element.id);
  };

  const handleContextMenu = (e: MouseEvent) => {
    e.preventDefault();
    // Context menu logic would go here
  };

  const handleDoubleClick = (e: MouseEvent) => {
    e.stopPropagation();
    // Enable inline editing for text elements
    if (element.type.includes('text') || element.type === 'heading' || element.type === 'paragraph') {
      // Inline editing logic
    }
  };

  const handleDeleteClick = (e: MouseEvent) => {
    e.stopPropagation();
    onDelete(element.id);
  };

  return (
    <div
      ref={elementRef}
      className={`absolute left-[${element.x}px] top-[${element.y}px] w-[${element.width}px] h-[${element.height}px] select-none ${
        isSelected ? 'ring-2 ring-primary/50' : ''
      }`}
      onMouseDown={handleMouseDown}
      onContextMenu={handleContextMenu}
      onDoubleClick={handleDoubleClick}
    >
      {/* Element Content */}
      <div
        className="relative w-full h-full bg-white/80 dark:bg-gray-800/80 border border-dashed border-gray-300/50 dark:border-gray-600/50 rounded-sm overflow-hidden"
        style={{
          ...element.styles,
          backgroundColor: element.styles.backgroundColor || 'transparent',
          border: element.styles.border || 'none',
          borderRadius: element.styles.borderRadius || '0px',
          padding: element.styles.padding || '0px',
          margin: element.styles.margin || '0px',
        }}
      >
        {/* Element-specific content would be rendered here */}
        <div className="flex h-full w-full items-center justify-center text-sm text-gray-500 dark:text-gray-400">
          {element.type}
        </div>
      </div>

      {/* Selection Outline */}
      {isSelected && (
        <SelectionOutline
          width={element.width}
          height={element.height}
        />
      )}

      {/* Resize Handles */}
      {isSelected && (
        <>
          <ResizeHandle position="top-left" onResizeStart={() => setIsResizing(true)} onResizeEnd={() => setIsResizing(false)} />
          <ResizeHandle position="top-right" onResizeStart={() => setIsResizing(true)} onResizeEnd={() => setIsResizing(false)} />
          <ResizeHandle position="bottom-left" onResizeStart={() => setIsResizing(true)} onResizeEnd={() => setIsResizing(false)} />
          <ResizeHandle position="bottom-right" onResizeStart={() => setIsResizing(true)} onResizeEnd={() => setIsResizing(false)} />
          <ResizeHandle position="top-center" onResizeStart={() => setIsResizing(true)} onResizeEnd={() => setIsResizing(false)} />
          <ResizeHandle position="bottom-center" onResizeStart={() => setIsResizing(true)} onResizeEnd={() => setIsResizing(false)} />
          <ResizeHandle position="center-left" onResizeStart={() => setIsResizing(true)} onResizeEnd={() => setIsResizing(false)} />
          <ResizeHandle position="center-right" onResizeStart={() => setIsResizing(true)} onResizeEnd={() => setIsResizing(false)} />
        </>
      )}

      {/* Delete Button */}
      {isSelected && (
        <button
          onClick={handleDeleteClick}
          className="absolute top-1 right-1 rounded-full w-5 h-5 flex items-center justify-center text-xs text-red-500 hover:bg-red-100 dark:hover:bg-red-900/20"
          aria-label="Delete element"
        >
          <span className="pointer-events-none">×</span>
        </button>
      )}
    </div>
  );
}