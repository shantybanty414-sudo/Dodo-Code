'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

interface HistoryItem {
  id: string;
  timestamp: number;
  action: string;
  data: any;
}

interface HistoryContextType {
  history: HistoryItem[];
  index: number; // Current position in history
  maxSize: number;
  push: (action: string, data: any) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  clear: () => void;
}

const HistoryContext = createContext<HistoryContextType | undefined>(undefined);

export function HistoryProvider({ children }: { children: ReactNode }) {
  const [history, setHistoryState] = useState<HistoryContextType['history']>([]);
  const [index, setIndex] = useState<HistoryContextType['index']>(-1);
  const maxSize = 50;

  const push = useCallback((action: string, data: any) => {
    setHistoryState(prev => {
      // Remove any future history when adding new action
      const newHistory = prev.slice(0, index + 1);
      const newItem: HistoryItem = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        action,
        data,
      };
      const updatedHistory = [...newHistory, newItem];
      // Limit history size
      if (updatedHistory.length > maxSize) {
        return updatedHistory.slice(updatedHistory.length - maxSize);
      }
      return updatedHistory;
    });
    setIndex(prev => Math.min(prev + 1, maxSize - 1));
  }, [index]);

  const undo = useCallback(() => {
    if (index > 0) {
      setIndex(prev => prev - 1);
    }
  }, [index]);

  const redo = useCallback(() => {
    if (index < history.length - 1) {
      setIndex(prev => prev + 1);
    }
  }, [history, index]);

  const clear = useCallback(() => {
    setHistoryState([]);
    setIndex(-1);
  }, []);

  return (
    <HistoryContext.Provider
      value={{
        history,
        index,
        maxSize,
        push,
        undo,
        redo,
        canUndo: index > 0,
        canRedo: index < history.length - 1,
        clear,
      }}
    >
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistory() {
  const context = useContext(HistoryContext);
  if (!context) {
    throw new Error('useHistory must be used within a HistoryProvider');
  }
  return context;
}