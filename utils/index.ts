import { CanvasElement, ElementStyle, Theme, Template } from '@/types';

// Utility functions for working with canvas elements
export const createElement = (type: string, x: number = 0, y: number = 0): Omit<CanvasElement, 'id'> => {
  return {
    type,
    x,
    y,
    width: 200,
    height: 100,
    styles: {},
    children: [],
  };
};

export const applyStyles = (element: CanvasElement, styles: Partial<ElementStyle>): CanvasElement => {
  return {
    ...element,
    styles: {
      ...element.styles,
      ...styles,
    },
  };
};

export const moveElement = (element: CanvasElement, x: number, y: number): CanvasElement => {
  return {
    ...element,
    x,
    y,
  };
};

export const resizeElement = (element: CanvasElement, width: number, height: number): CanvasElement => {
  return {
    ...element,
    width,
    height,
  };
};

export const duplicateElement = (element: CanvasElement): Omit<CanvasElement, 'id'> => {
  return {
    ...element,
    x: element.x + 20,
    y: element.y + 20,
  };
};

// Utility functions for working with themes
export const getDefaultTheme = (): Theme => {
  return {
    id: 'default',
    name: 'Default',
    colors: {
      primary: '#3b82f6', // blue-500
      secondary: '#6b7280', // gray-500
      accent: '#10b981', // emerald-500
      background: '#ffffff',
      foreground: '#111827', // gray-900
    },
    typography: {
      fontFamily: 'system-ui, sans-serif',
      headingFont: 'system-ui, sans-serif',
      baseSize: '16px',
      scale: 1.25,
    },
    spacing: {
      unit: 4,
      scale: [0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128],
    },
    borderRadius: {
      small: '0.25rem',
      medium: '0.5rem',
      large: '1rem',
    },
    shadows: {
      small: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
      medium: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      large: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    },
  };
};

// Utility functions for working with templates
export const getDefaultTemplates = (): Template[] => {
  return [
    {
      id: 'landing-page',
      name: 'Landing Page',
      category: 'Business',
      preview: '/templates/landing-page-preview.png',
      elements: [
        {
          type: 'section',
          x: 0,
          y: 0,
          width: 1200,
          height: 800,
          styles: {
            backgroundColor: '#f8fafc',
            padding: '64px',
          },
          children: [
            {
              type: 'container',
              x: 64,
              y: 64,
              width: 1072,
              height: 672,
              styles: {},
              children: [
                {
                  type: 'heading',
                  x: 0,
                  y: 0,
                  width: 1072,
                  height: 80,
                  styles: {
                    textAlign: 'center',
                    fontSize: '48px',
                    fontWeight: 'bold',
                    color: '#1e293b',
                  },
                  children: [],
                },
                {
                  type: 'paragraph',
                  x: 0,
                  y: 100,
                  width: 1072,
                  height: 60,
                  styles: {
                    textAlign: 'center',
                    fontSize: '20px',
                    color: '#64748b',
                  },
                  children: [],
                },
                {
                  type: 'button',
                  x: 486,
                  y: 200,
                  width: 100,
                  height: 48,
                  styles: {
                    backgroundColor: '#3b82f6',
                    color: 'white',
                    borderRadius: '0.375rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  },
                  children: [],
                },
              ],
            },
          ],
        },
      ],
      styles: {},
    },
    {
      id: 'portfolio',
      name: 'Portfolio',
      category: 'Creative',
      preview: '/templates/portfolio-preview.png',
      elements: [
        {
          type: 'section',
          x: 0,
          y: 0,
          width: 1200,
          height: 900,
          styles: {
            backgroundColor: '#ffffff',
          },
          children: [
            {
              type: 'container',
              x: 0,
              y: 0,
              width: 1200,
              height: 900,
              styles: {
                padding: '64px',
                display: 'flex',
                flexDirection: 'column',
                gap: '48px',
              },
              children: [
                {
                  type: 'heading',
                  x: 0,
                  y: 0,
                  width: 1200,
                  height: 80,
                  styles: {
                    textAlign: 'center',
                    fontSize: '40px',
                    fontWeight: 'bold',
                    color: '#111827',
                  },
                  children: [],
                },
                {
                  type: 'section',
                  x: 0,
                  y: 144,
                  width: 1200,
                  height: 600,
                  styles: {
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '24px',
                  },
                  children: [
                    {
                      type: 'container',
                      x: 0,
                      y: 0,
                      width: 384,
                      height: 180,
                      styles: {
                        backgroundColor: '#f8fafc',
                        borderRadius: '0.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      },
                      children: [],
                    },
                    {
                      type: 'container',
                      x: 408,
                      y: 0,
                      width: 384,
                      height: 180,
                      styles: {
                        backgroundColor: '#f8fafc',
                        borderRadius: '0.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      },
                      children: [],
                    },
                    {
                      type: 'container',
                      x: 816,
                      y: 0,
                      width: 384,
                      height: 180,
                      styles: {
                        backgroundColor: '#f8fafc',
                        borderRadius: '0.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      },
                      children: [],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
      styles: {},
    },
    {
      id: 'blog',
      name: 'Blog',
      category: 'Content',
      preview: '/templates/blog-preview.png',
      elements: [
        {
          type: 'section',
          x: 0,
          y: 0,
          width: 1200,
          height: 1000,
          styles: {
            backgroundColor: '#f8fafc',
          },
          children: [
            {
              type: 'container',
              x: 0,
              y: 0,
              width: 1200,
              height: 1000,
              styles: {
                padding: '64px',
                display: 'flex',
                gap: '48px',
              },
              children: [
                {
                  type: 'container',
                  x: 0,
                  y: 0,
                  width: 768,
                  height: 872,
                  styles: {
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '32px',
                  },
                  children: [
                    {
                      type: 'heading',
                      x: 0,
                      y: 0,
                      width: 768,
                      height: 60,
                      styles: {
                        fontSize: '32px',
                        fontWeight: 'bold',
                        color: '#111827',
                      },
                      children: [],
                    },
                    {
                      type: 'section',
                      x: 0,
                      y: 92,
                      width: 768,
                      height: 200,
                      styles: {
                        backgroundColor: '#ffffff',
                        borderRadius: '0.5rem',
                        padding: '24px',
                      },
                      children: [
                        {
                          type: 'heading',
                          x: 24,
                          y: 24,
                          width: 720,
                          height: 40,
                          styles: {
                            fontSize: '24px',
                            fontWeight: '600',
                            color: '#1e293b',
                          },
                          children: [],
                        },
                        {
                          type: 'paragraph',
                          x: 24,
                          y: 80,
                          width: 720,
                          height: 100,
                          styles: {
                            color: '#64748b',
                            lineHeight: '1.6',
                          },
                          children: [],
                        },
                      ],
                    },
                    {
                      type: 'section',
                      x: 0,
                      y: 324,
                      width: 768,
                      height: 200,
                      styles: {
                        backgroundColor: '#ffffff',
                        borderRadius: '0.5rem',
                        padding: '24px',
                      },
                      children: [
                        {
                          type: 'heading',
                          x: 24,
                          y: 24,
                          width: 720,
                          height: 40,
                          styles: {
                            fontSize: '24px',
                            fontWeight: '600',
                            color: '#1e293b',
                          },
                          children: [],
                        },
                        {
                          type: 'paragraph',
                          x: 24,
                          y: 80,
                          width: 720,
                          height: 100,
                          styles: {
                            color: '#64748b',
                            lineHeight: '1.6',
                          },
                          children: [],
                        },
                      ],
                    },
                  ],
                },
                {
                  type: 'container',
                  x: 800,
                  y: 0,
                  width: 336,
                  height: 872,
                  styles: {
                    backgroundColor: '#ffffff',
                    borderRadius: '0.5rem',
                    padding: '32px',
                  },
                  children: [
                    {
                      type: 'heading',
                      x: 0,
                      y: 0,
                      width: 336,
                      height: 40,
                      styles: {
                        fontSize: '20px',
                        fontWeight: '600',
                        color: '#111827',
                      },
                      children: [],
                    },
                    {
                      type: 'paragraph',
                      x: 0,
                      y: 60,
                      width: 336,
                      height: 80,
                      styles: {
                        fontSize: '14px',
                        color: '#64748b',
                      },
                      children: [],
                    },
                    {
                      type: 'heading',
                      x: 0,
                      y: 160,
                      width: 336,
                      height: 40,
                      styles: {
                        fontSize: '18px',
                        fontWeight: '600',
                        color: '#111827',
                      },
                      children: [],
                    },
                    {
                      type: 'paragraph',
                      x: 0,
                      y: 220,
                      width: 336,
                      height: 60,
                      styles: {
                        fontSize: '14px',
                        color: '#64748b',
                      },
                      children: [],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
      styles: {},
    },
  ];
};