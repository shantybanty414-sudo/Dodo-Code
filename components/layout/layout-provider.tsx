'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface LayoutContextType {
  layout: {
    width: number;
    height: number;
    backgroundColor: string;
  };
  setLayout: (layout: Partial<LayoutContextType['layout']>) => void;
}

const LayoutContext = createContext<LayoutContextType | undefined>(undefined);

export function LayoutProvider({ children }: { children: ReactNode }) {
  const [layout, setLayoutState] = useState<LayoutContextType['layout']>({
    width: 1920,
    height: 1080,
    backgroundColor: '#ffffff',
  });

  const setLayout = (updates: Partial<LayoutContextType['layout']>) => {
    setLayoutState(prev => ({ ...prev, ...updates }));
  };

  return (
    <LayoutContext.Provider value={{ layout, setLayout }}>
      {children}
    </LayoutContext.Provider>
  );
}

export function useLayout() {
  const context = useContext(LayoutContext);
  if (!context) {
    throw new Error('useLayout must be used within a LayoutProvider');
  }
  return context;
}