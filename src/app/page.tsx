'use client';

import React, { useState, useEffect } from 'react';
import AceEditor from 'react-ace';
import { encodePlantUML } from '@/lib/plantuml-encoder';
import { Loader2, Download, ZoomIn, ZoomOut, RefreshCw } from 'lucide-react';

// Import ace modes and themes
import 'ace-builds/src-noconflict/mode-plain_text';
import 'ace-builds/src-noconflict/theme-monokai';
import 'ace-builds/src-noconflict/ext-language_tools';

const DEFAULT_CODE = `@startuml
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

  useEffect(() => {
    const timer = setTimeout(() => {
      const newEncoded = encodePlantUML(code);
      setEncoded(newEncoded);
      setLoading(true);
    }, 500);

    return () => clearTimeout(timer);
  }, [code]);

  const imageUrl = `http://localhost:8080/svg/${encoded}`;

  return (
    <div className="flex flex-col h-screen bg-[#2f3129] text-white">
      {/* Toolbar */}
      <header className="flex items-center justify-between px-4 py-2 bg-[#1e1f1c] border-b border-gray-700">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold tracking-tight text-blue-400">PlantText <span className="text-gray-400 font-normal">Local</span></h1>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setZoom(prev => Math.max(prev - 10, 20))}
            className="p-2 hover:bg-gray-700 rounded transition"
            title="Zoom Out"
          >
            <ZoomOut size={18} />
          </button>
          <span className="text-sm font-mono w-12 text-center">{zoom}%</span>
          <button 
            onClick={() => setZoom(prev => Math.min(prev + 10, 300))}
            className="p-2 hover:bg-gray-700 rounded transition"
            title="Zoom In"
          >
            <ZoomIn size={18} />
          </button>
          <div className="w-px h-6 bg-gray-700 mx-2" />
          <button 
            onClick={() => window.open(imageUrl, '_blank')}
            className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 rounded text-sm font-medium transition"
          >
            <Download size={16} />
            Export SVG
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 overflow-hidden">
        {/* Editor Pane */}
        <div className="w-1/2 border-r border-gray-700">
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
            }}
          />
        </div>

        {/* Preview Pane */}
        <div className="w-1/2 bg-white overflow-auto flex items-center justify-center relative p-8">
          {loading && (
            <div className="absolute top-4 right-4 text-gray-400 animate-spin">
              <RefreshCw size={20} />
            </div>
          )}
          
          <div 
            style={{ 
              transform: `scale(${zoom / 100})`,
              transformOrigin: 'center center',
              transition: 'transform 0.2s ease-out'
            }}
            className="shadow-xl bg-white p-4"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={imageUrl} 
              alt="PlantUML Diagram" 
              onLoad={() => setLoading(false)}
              onError={() => setLoading(false)}
              className="max-w-none"
            />
          </div>

          {loading && !encoded && (
            <div className="flex flex-col items-center gap-2 text-gray-500">
              <Loader2 className="animate-spin" size={48} />
              <p>Rendering diagram...</p>
            </div>
          )}
        </div>
      </main>

      {/* Footer / Status Bar */}
      <footer className="px-4 py-1 bg-[#1e1f1c] border-t border-gray-700 text-[10px] text-gray-500 flex justify-between">
        <div>Ready to diagram</div>
        <div>Local Server: http://localhost:8080</div>
      </footer>
    </div>
  );
}
