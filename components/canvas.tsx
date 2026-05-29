import { DndContext } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useState, useRef, useCallback } from 'react';
import { CanvasElement } from './canvas-element';
import { ResponsiveControls } from './responsive-controls';

interface CanvasElementData {
  id: string;
  type: string;
  x: number;
  y: number;
  width: number;
  height: number;
  styles: Record<string, any>;
  children: CanvasElementData[];
}

export function Canvas() {
  const [elements, setElements] = useState<CanvasElementData[]>([]);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [activeElementId, setActiveElementId] = useState<string | null>(null);
  const [selectedElements, setSelectedElements] = useState<string[]>([]);

  const handleDragStart = (event: React.DragEvent) => {
    // Handle drag start for elements from sidebar
    const elementType = event.dataTransfer.getData('text/plain');
    if (elementType) {
      // Create new element at mouse position
      const newElement: CanvasElementData = {
        id: `${elementType}-${Date.now()}`,
        type: elementType,
        x: event.clientX,
        y: event.clientY,
        width: 200,
        height: 100,
        styles: {},
        children: [],
      };
      setElements((prev) => [...prev, newElement]);
    }
  };

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    // Handle dropping existing elements (reordering)
    const data = event.dataTransfer.getData('text/plain');
    if (data) {
      const draggedElementId = data;
      // Find the element being dragged
      const draggedElementIndex = elements.findIndex(
        (el) => el.id === draggedElementId
      );
      if (draggedElementIndex !== -1) {
        // Calculate new position based on drop location
        const newX = event.clientX;
        const newY = event.clientY;
        setElements((prev) => {
          const updated = [...prev];
          updated[draggedElementIndex] = {
            ...updated[draggedElementIndex],
            x: newX,
            y: newY,
          };
          return updated;
        });
      }
    }
  };

  const handleSelectElement = (elementId: string) => {
    setActiveElementId(elementId);
    setSelectedElements([elementId]);
  };

  const handleDeselectElement = () => {
    setActiveElementId(null);
    setSelectedElements([]);
  };

  const handleDeleteElement = (elementId: string) => {
    setElements((prev) => prev.filter((el) => el.id !== elementId));
    if (activeElementId === elementId) {
      handleDeselectElement();
    }
  };

  return (
    <div
      ref={canvasRef}
      className="relative overflow-auto bg-white/5 dark:bg-black/5"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {/* Grid Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 20 20\"><path fill=\"%23%23cbd5e1\" fill-opacity=\"0.1\" d=\"M10 0v20M0 10h20\"/><path fill=%23%23cbd5e1 fill-opacity=0.1 d=M0 0h20v20H0z\"/></svg>')]"></div>
      </div>

      {/* Canvas Elements */}
      <div className="relative min-h-[500px]">
        {elements.map((element) => (
          <CanvasElement
            key={element.id}
            element={element}
            isActive={element.id === activeElementId}
            isSelected={selectedElements.includes(element.id)}
            onSelect={handleSelectElement}
            onDeselect={handleDeselectElement}
            onDelete={handleDeleteElement}
          />
        ))}
      </div>

      {/* Responsive Controls */}
      <ResponsiveControls />
    </div>
  );
}