import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Zap, ArrowUp, ArrowDown, RefreshCw } from 'lucide-react';

export function AIAssistantPanel() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [history, setHistory] = useState<Array<{prompt: string; response: string}>>([]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsGenerating(true);

    // In a real implementation, this would call the AI API
    // For now, we'll simulate with a mock response
    const mockResponse = await simulateAIResponse(prompt);

    setResponse(mockResponse);
    setHistory([...history, { prompt, response: mockResponse }]);
    setPrompt('');
    setIsGenerating(false);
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

  const handleGenerateSection = async () => {
    setIsGenerating(true);
    // In a real implementation, this would generate and add a section to the canvas
    const mockResponse = "I've generated a new section based on your request. The section has been added to your canvas and can be customized using the properties panel.";
    setResponse(mockResponse);
    setHistory([...history, { prompt: 'Generate section', response: mockResponse }]);
    setIsGenerating(false);
  };

  const handleImproveSelection = async () => {
    setIsGenerating(true);
    // In a real implementation, this would improve the selected element
    const mockResponse = "I've improved the selected element based on best practices for usability and design.";
    setResponse(mockResponse);
    setHistory([...history, { prompt: 'Improve selection', response: mockResponse }]);
    setIsGenerating(false);
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="flex h-12 items-center justify-between px-4 border-b border-border">
        <h2 className="text-lg font-semibold">AI Assistant</h2>
        <div className="flex items-center space-x-2">
          <button className="rounded-md btn btn-sm" onClick={() => setPrompt('')} aria-label="Clear">
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Label htmlFor="ai-prompt">What would you like to create?</Label>
          <Textarea
            id="ai-prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe what you want to create... (e.g., 'Create a modern landing page for a SaaS product')"
            rows={4}
            disabled={isGenerating}
          />
          <Button
            type="submit"
            disabled={isGenerating || !prompt.trim()}
            className="w-full py-2"
          >
            {isGenerating ? 'Generating...' : 'Generate'}
          </button>
        </form>

        {response && (
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Response</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm">{response}</p>
              <div className="flex justify-end space-x-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => {
                    // Apply suggestion to canvas
                  }}
                >
                  <ArrowUp className="h-3 w-3" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => {
                    // Regenerate
                  }}
                >
                  <RefreshCw className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {history.length > 0 && (
          <div className="mt-4">
            <h3 className="text-sm font-medium mb-2">History</h3>
            <div className="space-y-2">
              {history.slice(-5).map((item, index) => (
                <div key={index} className="border border-border rounded-sm p-2">
                  <p className="font-medium text-sm">{item.prompt}</p>
                  <p className="text-sm text-muted-foreground">{item.response}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex h-12 items-center justify-between px-4 border-t border-border">
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="icon"
            onClick={handleGenerateSection}
            disabled={isGenerating}
          >
            <Zap className="h-3 w-3" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={handleImproveSelection}
            disabled={isGenerating}
          >
            <Zap className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </div>
  );
}