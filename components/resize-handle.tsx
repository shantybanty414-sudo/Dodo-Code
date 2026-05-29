import { useState } from 'react';

interface ResizeHandleProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top-center' | 'bottom-center' | 'center-left' | 'center-right';
  onResizeStart: () => void;
  onResizeEnd: () => void;
}

export function ResizeHandle({
  position,
  onResizeStart,
  onResizeEnd,
}: ResizeHandleProps) {
  const [isActive, setIsActive] = useState(false);

  const handleMouseDown = (e: MouseEvent) => {
    e.stopPropagation();
    onResizeStart();
    setIsActive(true);
  };

  const handleMouseUp = () => {
    onResizeEnd();
    setIsActive(false);
  };

  // Get cursor style based on position
  const getCursorStyle = () => {
    switch (position) {
      case 'top-left':
      case 'bottom-right':
        return 'nwse-resize';
      case 'top-right':
      case 'bottom-left':
        return 'nesw-resize';
      case 'top-center':
      case 'bottom-center':
        return 'ns-resize';
      case 'center-left':
      case 'center-right':
        return 'ew-resize';
      default:
        return 'auto';
    }
  };

  // Get position style
  const getPositionStyle = () => {
    switch (position) {
      case 'top-left':
        return { top: '-4px', left: '-4px' };
      case 'top-right':
        return { top: '-4px', right: '-4px' };
      case 'bottom-left':
        return { bottom: '-4px', left: '-4px' };
      case 'bottom-right':
        return { bottom: '-4px', right: '-4px' };
      case 'top-center':
        return { top: '-4px', left: '50%', transform: 'translateX(-50%)' };
      case 'bottom-center':
        return { bottom: '-4px', left: '50%', transform: 'translateX(-50%)' };
      case 'center-left':
        return { top: '50%', left: '-4px', transform: 'translateY(-50%)' };
      case 'center-right':
        return { top: '50%', right: '-4px', transform: 'translateY(-50%)' };
      default:
        return {};
    }
  };

  return (
    <div
      style={{
        position: 'absolute',
        width: '8px',
        height: '8px',
        backgroundColor: isActive ? '#3b82f6' : '#e5e7eb',
        border: '1px solid #d1d5db',
        borderRadius: '9999px',
        cursor: getCursorStyle(),
        ...getPositionStyle(),
      }}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    />
  );
}