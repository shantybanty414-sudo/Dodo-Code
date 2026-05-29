// Simple verification file to check TypeScript compilation
import { useEditorStore } from '@/lib/store';
import { getDefaultTheme } from '@/utils';
import { CanvasElement } from '@/types';

// This file is just to verify that our TypeScript compiles correctly
// It doesn't need to be executed, just needs to pass type checking

const verifyTypes = () => {
  // Test store
  const store = useEditorStore.getState();

  // Test theme
  const theme = getDefaultTheme();

  // Test element creation
  const element: CanvasElement = {
    id: 'test-1',
    type: 'heading',
    x: 0,
    y: 0,
    width: 200,
    height: 100,
    styles: {},
    children: [],
  };

  // Just to prevent unused variable warnings in strict mode
  return { store, theme, element };
};

export default verifyTypes;