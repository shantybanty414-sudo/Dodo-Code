'use client';

import { useState } from 'react';
import type { Draggable } from '@dnd-kit/core';
import type { DndContext } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { Closer, MoreHorizontal, Trash2 } from 'lucide-react';

interface ItemProps {
  id: string;
  label: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

export function CategoryItem({ id, label, icon }: ItemProps) {
  const [isDragging, setIsDragging] = useState(false);

  return (
    <div
      className={`flex items-center justify-between px-3 py-2 rounded-sm cursor-pointer hover:bg-muted transition-colors ${
        isDragging ? 'opacity-50' : ''
      }`}
      draggable
      onDragStart={() => setIsDragging(true)}
      onDragEnd={() => setIsDragging(false)}
    >
      <div className="flex items-center gap-2">
        <icon className="h-4 w-4" />
        <span className="text-sm">{label}</span>
      </div>
      <div className="flex items-center gap-1">
        <MoreHorizontal className="h-3 w-3 opacity-50" />
        <Trash2 className="h-3 w-3 opacity-50 hover:text-destructive" />
      </div>
    </div>
  );
}