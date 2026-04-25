'use client';

import React, { useState, useEffect } from 'react';
import AceEditor from 'react-ace';
import { encodePlantUML } from '@/lib/plantuml-encoder';
import { 
  Loader2, 
  Download, 
  ZoomIn, 
  ZoomOut, 
  RefreshCw, 
  Copy, 
  ExternalLink,
  Moon,
  Sun,
  Monitor,
  Layout as LayoutIcon,
  Maximize2
} from 'lucide-react';
import { 
  Group as PanelGroup,
  Panel, 
  Separator as PanelResizeHandle 
} from 'react-resizable-panels';
import { AppSidebar } from '@/components/AppSidebar';
import { cn } from '@/lib/utils';

// Import ace modes and themes
import 'ace-builds/src-noconflict/mode-plain_text';
import 'ace-builds/src-noconflict/theme-monokai';
import 'ace-builds/src-noconflict/ext-language_tools';

const DEFAULT_CODE = `@startuml
skinparam backgroundColor #fcfcfc
skinparam handwritten false
skinparam roundcorner 10
skinparam defaultFontName "Montserrat"

title Simple Sequence Diagram

Alice -> Bob: Authentication Request
Bob --> Alice: Authentication Response

Alice -> Bob: Another authentication Request
Alice <-- Bob: Another authentication Response
@enduml`;

export default function Home() {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [encoded, setEncoded] = useState('');
  const [loading, setLoading] = useState(false);
  const [zoom, setZoom] = useState(100);
  const [isPreviewDark, setIsPreviewDark] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const newEncoded = encodePlantUML(code);
      setEncoded(newEncoded);
      setLoading(true);
    }, 500);

    return () => clearTimeout(timer);
  }, [code]);

  const imageUrl = `http://localhost:8080/svg/${encoded}`;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setToast({ message: 'URL copied to clipboard!', type: 'success' });
  };

  return (
    <div className="flex h-screen bg-[#1e1f1c] text-gray-300 font-sans overflow-hidden">
      {/* Sidebar */}
      {showSidebar && (
        <AppSidebar onSelectSnippet={(newCode) => setCode(newCode)} />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header / Toolbar */}
        <header className="h-14 border-b border-white/5 bg-[#1e1f1c] flex items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setShowSidebar(!showSidebar)}
              className="p-2 hover:bg-white/5 rounded-md transition-colors text-gray-500 hover:text-white"
            >
              <LayoutIcon size={18} />
            </button>
            <div className="h-4 w-px bg-white/10 mx-1" />
            <span className="text-sm font-medium text-gray-400">Untitled Diagram</span>
          </div>

          <div className="flex items-center gap-1">
            <div className="flex items-center bg-white/5 rounded-lg p-1 mr-2">
              <button 
                onClick={() => setZoom(prev => Math.max(prev - 10, 20))}
                className="p-1.5 hover:bg-white/10 rounded transition-colors"
              >
                <ZoomOut size={16} />
              </button>
              <span className="text-[11px] font-mono w-10 text-center text-gray-400">{zoom}%</span>
              <button 
                onClick={() => setZoom(prev => Math.min(prev + 10, 300))}
                className="p-1.5 hover:bg-white/10 rounded transition-colors"
              >
                <ZoomIn size={16} />
              </button>
            </div>

            <div className="h-4 w-px bg-white/10 mx-2" />

            <button 
              onClick={() => setIsPreviewDark(!isPreviewDark)}
              className="p-2 hover:bg-white/5 rounded-md transition-colors text-gray-500 hover:text-white"
              title="Toggle Preview Theme"
            >
              {isPreviewDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button 
              onClick={() => copyToClipboard(imageUrl)}
              className="p-2 hover:bg-white/5 rounded-md transition-colors text-gray-500 hover:text-white"
              title="Copy Image URL"
            >
              <Copy size={18} />
            </button>

            <button 
              onClick={() => window.open(imageUrl, '_blank')}
              className="flex items-center gap-2 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition-all shadow-lg shadow-blue-600/20 active:scale-95 ml-2"
            >
              <Download size={16} />
              <span>Export</span>
            </button>
          </div>
        </header>

        {/* Workspace Panels */}
        <div className="flex-1 overflow-hidden">
          <PanelGroup orientation="horizontal">
            {/* Editor Panel */}
            <Panel defaultSize={40} minSize={20}>
              <div className="h-full relative group">
                <AceEditor
                  mode="plain_text"
                  theme="monokai"
                  name="plantuml-editor"
                  onChange={setCode}
                  value={code}
                  fontSize={14}
                  width="100%"
                  height="100%"
                  showPrintMargin={false}
                  showGutter={true}
                  highlightActiveLine={true}
                  setOptions={{
                    enableBasicAutocompletion: true,
                    enableLiveAutocompletion: true,
                    enableSnippets: false,
                    showLineNumbers: true,
                    tabSize: 2,
                    useWorker: false,
                  }}
                  style={{ backgroundColor: '#1e1f1c' }}
                />
              </div>
            </Panel>

            <PanelResizeHandle className="w-1.5 hover:w-2 bg-black/20 hover:bg-blue-500/50 transition-all flex items-center justify-center cursor-col-resize">
               <div className="w-0.5 h-8 bg-white/10 rounded-full" />
            </PanelResizeHandle>

            {/* Preview Panel */}
            <Panel defaultSize={60} minSize={20}>
              <div className={cn(
                "h-full overflow-auto flex items-center justify-center relative p-12 transition-colors duration-300 pattern-grid-lg",
                isPreviewDark ? "bg-[#121212]" : "bg-[#f8f9fa]"
              )}>
                {loading && (
                  <div className="absolute top-6 right-6 flex items-center gap-2 text-blue-500/50 text-xs font-medium animate-pulse">
                    <RefreshCw size={14} className="animate-spin" />
                    Rendering...
                  </div>
                )}
                
                <div 
                  style={{ 
                    transform: `scale(${zoom / 100})`,
                    transformOrigin: 'center center',
                    transition: 'transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)'
                  }}
                  className={cn(
                    "relative transition-all duration-300",
                    isPreviewDark ? "shadow-2xl shadow-black/50" : "shadow-xl shadow-black/5"
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={imageUrl} 
                    alt="PlantUML Diagram" 
                    onLoad={() => setLoading(false)}
                    onError={() => setLoading(false)}
                    className="max-w-none bg-white rounded-sm"
                  />
                </div>

                {loading && !encoded && (
                  <div className="flex flex-col items-center gap-4 text-gray-500 bg-[#1e1f1c]/50 p-8 rounded-2xl backdrop-blur-md border border-white/5">
                    <Loader2 className="animate-spin text-blue-500" size={32} />
                    <p className="text-sm font-medium">Preparing your diagram...</p>
                  </div>
                )}
              </div>
            </Panel>
          </PanelGroup>
        </div>

        {/* Toast Notification */}
        {toast && (
          <div className="absolute bottom-12 right-6 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-xl shadow-blue-600/20 text-sm font-medium animate-in slide-in-from-bottom-4 fade-in duration-300 z-50 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            {toast.message}
          </div>
        )}

        {/* Status Bar */}
        <footer className="h-8 border-t border-white/5 bg-[#1e1f1c] flex items-center justify-between px-4 text-[10px] uppercase tracking-wider font-bold text-gray-600">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              <span>Engine: Local 8080</span>
            </div>
            <div className="h-3 w-px bg-white/5" />
            <span>Characters: {code.length}</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Next.js 16</span>
            <div className="h-3 w-px bg-white/5" />
            <span>v0.2.0</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
