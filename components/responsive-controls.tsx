import { useState } from 'react';

export function ResponsiveControls() {
  const [activeDevice, setActiveDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  return (
    <div className="absolute bottom-4 right-4 flex items-center gap-2">
      <button
        onClick={() => setActiveDevice('desktop')}
        className={`p-2 rounded-sm ${activeDevice === 'desktop' ? 'bg-primary bg-opacity-20' : 'bg-transparent'} hover:bg-muted/50`}
        aria-label="Desktop view"
      >
        <span className="text-xs">Desktop</span>
      </button>
      <button
        onClick={() => setActiveDevice('tablet')}
        className={`p-2 rounded-sm ${activeDevice === 'tablet' ? 'bg-primary bg-opacity-20' : 'bg-transparent'} hover:bg-muted/50`}
        aria-label="Tablet view"
      >
        <span className="text-xs">Tablet</span>
      </button>
      <button
        onClick={() => setActiveDevice('mobile')}
        className={`p-2 rounded-sm ${activeDevice === 'mobile' ? 'bg-primary bg-opacity-20' : 'bg-transparent'} hover:bg-muted/50`}
        aria-label="Mobile view"
      >
        <span className="text-xs">Mobile</span>
      </button>
    </div>
  );
}