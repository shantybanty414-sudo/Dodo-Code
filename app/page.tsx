

"use client";
import { Sidebar } from '@/components/sidebar';
import { TopBar } from '@/components/top-bar';
import { Canvas } from '@/components/canvas';
import { PropertiesPanel } from '@/components/properties-panel';
import { AIAssistantPanel } from '@/components/ai-assistant-panel';
import { Modal } from '@/components/ui/modal';
import { useState } from 'react';

export default function Home() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border">
        <Sidebar />
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <TopBar />

        {/* Main Editor Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Canvas */}
          <Canvas className="flex-1 relative border-b border-t" />

          {/* Properties Panel */}
          <aside className="w-80 border-l border-border">
            <PropertiesPanel />
          </aside>
        </div>
      </div>

      {/* AI Assistant Panel */}
      <aside className="w-80 border-l border-border">
        <AIAssistantPanel />
      </aside>

      {/* Settings Modal */}
      <Modal
        open={isSettingsOpen}
        onOpenChange={setIsSettingsOpen}
        className="w-full max-w-md"
      >
        <div className="space-y-4">
          <h2 className="text-lg font-medium">Project Settings</h2>
          <div className="space-y-2">
            <label className="flex items-center space-x-2">
              <span>Project Name</span>
              <input
                type="text"
                className="flex-1 border border-input bg-background"
                placeholder="My Website"
              />
            </label>
          </div>
          <div className="flex justify-end space-x-2">
            <button
              onClick={() => setIsSettingsOpen(false)}
              className="rounded-md border border-input bg-background px-3 py-2 text-sm font-medium"
            >
              Cancel
            </button>
            <button
              onClick={() => setIsSettingsOpen(false)}
              className="rounded-md border border-primary bg-primary px-3 py-2 text-sm font-medium text-primary-foreground"
            >
              Save
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
