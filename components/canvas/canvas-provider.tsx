'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface CanvasContextType {
  elements: {
    id: string;
    type: string;
    x: number;
    y: number;
    width: number;
    height: number;
    styles: Record<string, any>;
    children: any[];
  }[];
  selectedElementId: string | null;
  selectedElementIds: string[];
  setElements: (elements: CanvasContextType['elements']) => void;
  addElement: (element: Omit<CanvasContextType['elements'][0], 'id'>) => void;
  updateElement: (id: string, updates: Partial<Omit<CanvasContextType['elements'][0], 'id'>>) => void;
  deleteElement: (id: string) => void;
  setSelectedElementId: (id: string | null) => void;
  setSelectedElementIds: (ids: string[]) => void;
  addToSelection: (id: string) => void;
  removeFromSelection: (id: string) => void;
  clearSelection: () => void;
}

const CanvasContext = createContext<CanvasContextType | undefined>(undefined);

export function CanvasProvider({ children }: { children: ReactNode }) {
  const [elements, setElementsState] = useState<CanvasContextType['elements']>([]);
  const [selectedElementId, setSelectedElementIdState] = useState<CanvasContextType['selectedElementId']>(null);
  const [selectedElementIds, setSelectedElementIdsState] = useState<CanvasContextType['selectedElementIds']>([]);

  const setElements = (elements: CanvasContextType['elements']) => {
    setElementsState(elements);
  };

  const addElement = (element: Omit<CanvasContextType['elements'][0], 'id'>) => {
    const newElement = {
      ...element,
      id: `${element.type}-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
    };
    setElementsState(prev => [...prev, newElement]);
  };

  const updateElement = (id: string, updates: Partial<Omit<CanvasContextType['elements'][0], 'id'>>) => {
    setElementsState(prev =>
      prev.map(el => (el.id === id ? { ...el, ...updates } : el))
    );
  };

  const deleteElement = (id: string) => {
    setElementsState(prev => prev.filter(el => el.id !== id));
    // Clear selection if deleted element was selected
    if (selectedElementId === id) {
      setSelectedElementIdState(null);
    }
    setSelectedElementIdsState(prev => prev.filter(id => id !== id));
  };

  const setSelectedElementId = (id: string | null) => {
    setSelectedElementIdState(id);
    if (id === null) {
      setSelectedElementIdsState([]);
    } else {
      setSelectedElementIdsState([id]);
    }
  };

  const setSelectedElementIds = (ids: string[]) => {
    setSelectedElementIdsState(ids);
    // Set the first selected element as the active one
    setSelectedElementIdState(ids[0] ?? null);
  };

  const addToSelection = (id: string) => {
    setSelectedElementIdsState(prev => {
      if (prev.includes(id)) return prev;
      return [...prev, id];
    });
    // If no active element, set this as active
    if (selectedElementId === null) {
      setSelectedElementIdState(id);
    }
  };

  const removeFromSelection = (id: string) => {
    setSelectedElementIdsState(prev => prev.filter(id => id !== id));
    // If removed element was active, set another selected element as active or null
    if (selectedElementId === id) {
      const newActiveId = selectedElementIds.find(id => id !== id) ?? null;
      setSelectedElementIdState(newActiveId);
    }
  };

  const clearSelection = () => {
    setSelectedElementIdState(null);
    setSelectedElementIdsState([]);
  };

  return (
    <CanvasContext.Provider
      value={{
        elements,
        selectedElementId,
        selectedElementIds,
        setElements,
        addElement,
        updateElement,
        deleteElement,
        setSelectedElementId,
        setSelectedElementIds,
        addToSelection,
        removeFromSelection,
        clearSelection,
      }}
    >
      {children}
    </CanvasContext.Provider>
  );
}

export function useCanvas() {
  const context = useContext(CanvasContext);
  if (!context) {
    throw new Error('useCanvas must be used within a CanvasProvider');
  }
  return context;
}