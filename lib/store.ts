import { create } from 'zustand';

interface EditorState {
  // Canvas state
  elements: any[];
  selectedElementId: string | null;
  selectedElementIds: string[];

  // Actions
  setElements: (elements: any[]) => void;
  addElement: (element: Omit<any, 'id'>) => void;
  updateElement: (id: string, updates: Partial<Omit<any, 'id'>>) => void;
  deleteElement: (id: string) => void;
  setSelectedElementId: (id: string | null) => void;
  setSelectedElementIds: (ids: string[]) => void;
  addToSelection: (id: string) => void;
  removeFromSelection: (id: string) => void;
  clearSelection: () => void;

  // History
  historyIndex: number;
  canUndo: boolean;
  canRedo: boolean;
  undo: () => void;
  redo: () => void;

  // UI State
  sidebarWidth: number;
  setSidebarWidth: (width: number) => void;
  isPropertiesPanelOpen: boolean;
  setIsPropertiesPanelOpen: (open: boolean) => void;
  isAIAssistantPanelOpen: boolean;
  setIsAIAssistantPanelOpen: (open: boolean) => void;

  // Responsive controls
  activeDevice: 'desktop' | 'tablet' | 'mobile';
  setActiveDevice: (device: 'desktop' | 'tablet' | 'mobile') => void;

  // Zoom
  zoomLevel: number;
  setZoomLevel: (level: number) => void;
}

export const useEditorStore = create<EditorState>((set, get) => ({
  // Initial state
  elements: [],
  selectedElementId: null,
  selectedElementIds: [],

  // Canvas actions
  setElements: (elements) => set({ elements }),
  addElement: (element) => set((state) => ({
    elements: [...state.elements, { ...element, id: `${element.type}-${Date.now()}-${Math.floor(Math.random() * 10000)}` }]
  })),
  updateElement: (id, updates) => set((state) => ({
    elements: state.elements.map(el => el.id === id ? { ...el, ...updates } : el)
  })),
  deleteElement: (id) => set((state) => {
    const newElements = state.elements.filter(el => el.id !== id);
    // Clear selection if deleted element was selected
    let selectedElementId = state.selectedElementId;
    let selectedElementIds = state.selectedElementIds;

    if (selectedElementId === id) {
      selectedElementId = null;
    }

    selectedElementIds = selectedElementIds.filter(id => id !== id);

    return {
      elements: newElements,
      selectedElementId,
      selectedElementIds
    };
  }),
  setSelectedElementId: (id) => set({
    selectedElementId: id,
    selectedElementIds: id ? [id] : []
  }),
  setSelectedElementIds: (ids) => set({
    selectedElementIds: ids,
    selectedElementId: ids[0] ?? null
  }),
  addToSelection: (id) => set((state) => {
    if (state.selectedElementIds.includes(id)) return state;
    const newIds = [...state.selectedElementIds, id];
    return {
      selectedElementIds: newIds,
      selectedElementId: state.selectedElementId === null ? id : state.selectedElementId
    };
  }),
  removeFromSelection: (id) => set((state) => {
    const newIds = state.selectedElementIds.filter(selectionId => selectionId !== id);
    let selectedElementId = state.selectedElementId;
    if (selectedElementId === id) {
      selectedElementId = newIds[0] ?? null;
    }
    return {
      selectedElementIds: newIds,
      selectedElementId
    };
  }),
  clearSelection: () => set({ selectedElementId: null, selectedElementIds: [] }),

  // History (simplified)
  historyIndex: -1,
  canUndo: false,
  canRedo: false,
  undo: () => set((state) => {
    if (state.historyIndex > 0) {
      return { historyIndex: state.historyIndex - 1 };
    }
    return state;
  }),
  redo: () => set((state) => {
    // In a full implementation, we would have a history stack
    // This is a simplified version
    return state;
  }),

  // UI State
  sidebarWidth: 280,
  setSidebarWidth: (width) => set({ sidebarWidth: width }),
  isPropertiesPanelOpen: true,
  setIsPropertiesPanelOpen: (open) => set({ isPropertiesPanelOpen: open }),
  isAIAssistantPanelOpen: true,
  setIsAIAssistantPanelOpen: (open) => set({ isAIAssistantPanelOpen: open }),

  // Responsive controls
  activeDevice: 'desktop',
  setActiveDevice: (device) => set({ activeDevice: device }),

  // Zoom
  zoomLevel: 100,
  setZoomLevel: (level) => set({ zoomLevel: Math.max(25, Math.min(200, level)) }),
}));