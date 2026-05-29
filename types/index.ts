export type DeviceType = 'desktop' | 'tablet' | 'mobile';

export interface CanvasElement {
  id: string;
  type: string;
  x: number;
  y: number;
  width: number;
  height: number;
  styles: Record<string, any>;
  children: CanvasElement[];
}

export interface ElementStyle {
  position?: string;
  left?: string | number;
  top?: string | number;
  width?: string | number;
  height?: string | number;
  margin?: string | number;
  padding?: string | number;
  backgroundColor?: string;
  border?: string;
  borderRadius?: string | number;
  boxShadow?: string;
  opacity?: number;
  display?: string;
  flexDirection?: string;
  justifyContent?: string;
  alignItems?: string;
  gap?: string | number;
  fontFamily?: string;
  fontSize?: string | number;
  fontWeight?: string | number;
  textAlign?: string;
  color?: string;
  zIndex?: number;
  overflow?: string;
  cursor?: string;
  [key: string]: any;
}

export interface AISuggestion {
  id: string;
  type: 'layout' | 'content' | 'style' | 'component';
  title: string;
  description: string;
  preview: string;
  action: () => Promise<void>;
}

export interface Template {
  id: string;
  name: string;
  category: string;
  preview: string;
  elements: CanvasElement[];
  styles: Record<string, any>;
}

export interface Theme {
  id: string;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
  };
  typography: {
    fontFamily: string;
    headingFont: string;
    baseSize: string;
    scale: number;
  };
  spacing: {
    unit: number;
    scale: number[];
  };
  borderRadius: {
    small: string;
    medium: string;
    large: string;
  };
  shadows: {
    small: string;
    medium: string;
    large: string;
  };
}

export interface Project {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  elements: CanvasElement[];
  styles: Record<string, any>;
  settings: {
    pageTitle: string;
    backgroundColor: string;
    fontFamily: string;
  };
}