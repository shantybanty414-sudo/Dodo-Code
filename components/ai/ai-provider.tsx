'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface AIContextType {
  isGenerating: boolean;
  response: string;
  setIsGenerating: (isGenerating: boolean) => void;
  setResponse: (response: string) => void;
  generateFromPrompt: (prompt: string) => Promise<void>;
  improveSelection: () => Promise<void>;
  generateSection: () => Promise<void>;
}

const AIContext = createContext<AIContextType | undefined>(undefined);

export function AIProvider({ children }: { children: ReactNode }) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [response, setResponse] = useState('');

  const generateFromPrompt = async (prompt: string) => {
    setIsGenerating(true);
    try {
      // In a real implementation, this would call the AI API (Claude, OpenAI, etc.)
      // For now, we'll simulate the response
      const aiResponse = await simulateAIResponse(prompt);
      setResponse(aiResponse);
    } finally {
      setIsGenerating(false);
    }
  };

  const improveSelection = async () => {
    setIsGenerating(true);
    try {
      // In a real implementation, this would improve the selected element
      const aiResponse = await simulateAIResponse("Improve the selected element based on design best practices");
      setResponse(aiResponse);
    } finally {
      setIsGenerating(false);
    }
  };

  const generateSection = async () => {
    setIsGenerating(true);
    try {
      // In a real implementation, this would generate and add a section to the canvas
      const aiResponse = await simulateAIResponse("Generate a new section based on current context");
      setResponse(aiResponse);
    } finally {
      setIsGenerating(false);
    }
  };

  const simulateAIResponse = async (prompt: string): Promise<string> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const lowerPrompt = prompt.toLowerCase();

    if (lowerPrompt.includes('create') || lowerPrompt.includes('generate') || lowerPrompt.includes('build')) {
      if (lowerPrompt.includes('landing page') || lowerPrompt.includes('homepage')) {
        return "I've created a modern landing page with a hero section, features section, testimonials, and a call-to-action. The design uses a clean, professional layout with a blue and white color scheme. Would you like me to adjust any specific elements?";
      } else if (lowerPrompt.includes('ecommerce') || lowerPrompt.includes('store') || lowerPrompt.includes('shop')) {
        return "I've generated an e-commerce store layout with product grid, shopping cart, and checkout flow. The design includes product cards, filtering options, and a responsive layout optimized for mobile shopping.";
      } else if (lowerPrompt.includes('blog') || lowerPrompt.includes('article')) {
        return "I've created a blog layout with featured posts, recent posts sidebar, and newsletter signup. The design uses a clean typography hierarchy and includes space for author bios and social sharing.";
      } else if (lowerPrompt.includes('portfolio')) {
        return "I've generated a portfolio showcase with project gallery, about section, and contact form. The design focuses on visual presentation with large image grids and minimal text.";
      } else {
        return "I've created a modern webpage based on your description. The design includes a header, main content area, and footer with appropriate spacing and typography. Let me know if you'd like to customize any specific sections.";
      }
    } else if (lowerPrompt.includes('color') || lowerPrompt.includes('palette') || lowerPrompt.includes('theme')) {
      return "I've generated a modern color palette with blue (#3b82f6) as the primary color, gray (#6b7280) for secondary, and green (#10b981) for accent colors. This palette works well for tech and business websites.";
    } else if (lowerPrompt.includes('layout') || lowerPrompt.includes('structure')) {
      return "I've suggested a layout structure with header, hero section, two-column content area, sidebar, and footer. This provides a good balance of navigation, content, and supplementary information.";
    } else if (lowerPrompt.includes('text') || lowerPrompt.includes('content') || lowerPrompt.includes('copy')) {
      return "I've improved the text content to be more engaging and benefit-focused. The copy now uses active voice, clear value propositions, and includes calls-to-action where appropriate.";
    } else {
      return "I understand you're looking for assistance with your website design. I can help with layout suggestions, color palettes, content creation, and structural recommendations. Could you provide more specific details about what you'd like to create?";
    }
  };

  return (
    <AIContext.Provider value={{
      isGenerating,
      response,
      setIsGenerating,
      setResponse,
      generateFromPrompt,
      improveSelection,
      generateSection,
    }}>
      {children}
    </AIContext.Provider>
  );
}

export function useAI() {
  const context = useContext(AIContext);
  if (!context) {
    throw new Error('useAI must be used within an AIProvider');
  }
  return context;
}