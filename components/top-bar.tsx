import { Undo, Redo, Save, Share2, Play, Zap, Search, Maximize, Minus, Plus } from 'lucide-react';
import { useState } from 'react';

export function TopBar() {
  const [zoomLevel, setZoomLevel] = useState(100);

  return (
    <div className="flex h-14 items-center justify-between px-4 border-b border-border bg-background/50 backdrop-blur-sm">
      {/* Left Side - Navigation */}
      <div className="flex items-center gap-4">
        <button className="btn btn-sm btn-outline" aria-label="Undo">
          <Undo className="h-4 w-4" />
        </button>
        <button className="btn btn-sm btn-outline" aria-label="Redo">
          <Redo className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-2">
          <button className="btn btn-sm btn-outline" onClick={() => setZoomLevel(Math.max(25, zoomLevel - 25))}>
            <Minus className="h-4 w-4" />
          </button>
          <span className="text-sm">{zoomLevel}%</span>
          <button className="btn btn-sm btn-outline" onClick={() => setZoomLevel(Math.min(200, zoomLevel + 25))}>
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Center - Actions */}
      <div className="flex items-center gap-4">
        <button className="btn btn-sm btn-outline" aria-label="Save">
          <Save className="h-4 w-4" />
        </button>
        <button className="btn btn-sm btn-outline" aria-label="Publish">
          <Share2 className="h-4 w-4" />
        </button>
        <button className="btn btn-sm btn-outline" aria-label="Preview">
          <Play className="h-4 w-4" />
        </button>
        <button className="btn btn-sm btn-outline" aria-label="AI Generate">
          <Zap className="h-4 w-4" />
        </button>
        <button className="btn btn-sm btn-outline" aria-label="Search">
          <Search className="h-4 w-4" />
        </button>
      </div>

      {/* Right Side - View Controls */}
      <div className="flex items-center gap-2">
        <button className="btn btn-sm btn-outline" aria-label="Zoom Out">
          <Minus className="h-4 w-4" />
        </button>
        <button className="btn btn-sm btn-outline" aria-label="Zoom In">
          <Plus className="h-4 w-4" />
        </button>
        <button className="btn btn-sm btn-outline" aria-label="Fullscreen">
          <Maximize className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}