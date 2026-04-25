'use client';

import React from 'react';
import { 
  FileText, 
  Settings, 
  History, 
  Plus, 
  ChevronRight,
  Database,
  Image as ImageIcon,
  Code2
} from 'lucide-react';
import { cn } from '@/lib/utils';

const SNIPPETS = [
  { id: '1', title: 'Sequence Diagram', code: '@startuml\nAlice -> Bob: Hello\n@enduml' },
  { id: '2', title: 'Class Diagram', code: '@startuml\nclass Car\nCar *-- Wheel\n@enduml' },
  { id: '3', title: 'Mind Map', code: '@startmindmap\n* Root\n** Child 1\n** Child 2\n@endmindmap' },
];

export function AppSidebar({ onSelectSnippet }: { onSelectSnippet: (code: string) => void }) {
  return (
    <div className="w-64 bg-[#1e1f1c] border-r border-white/5 flex flex-col h-full overflow-hidden select-none">
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <ImageIcon className="text-white" size={18} />
          </div>
          <span className="font-heading font-bold text-lg tracking-tight">PlantText</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-4 space-y-6">
        <div>
          <div className="px-3 mb-2 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Workspace</span>
            <button className="p-1 hover:bg-white/10 rounded transition-colors text-gray-400">
              <Plus size={14} />
            </button>
          </div>
          <div className="space-y-0.5">
            <SidebarItem icon={<FileText size={16} />} label="Current Diagram" active />
            <SidebarItem icon={<History size={16} />} label="Recent" />
            <SidebarItem icon={<Database size={16} />} label="Saved Sketches" />
          </div>
        </div>

        <div>
          <div className="px-3 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Examples</span>
          </div>
          <div className="space-y-0.5">
            {SNIPPETS.map(snippet => (
              <SidebarItem 
                key={snippet.id} 
                icon={<Code2 size={16} />} 
                label={snippet.title} 
                onClick={() => onSelectSnippet(snippet.code)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-white/5 mt-auto">
        <SidebarItem icon={<Settings size={16} />} label="Settings" />
      </div>
    </div>
  );
}

function SidebarItem({ 
  icon, 
  label, 
  active = false, 
  onClick 
}: { 
  icon: React.ReactNode; 
  label: string; 
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 group",
        active 
          ? "bg-blue-600/10 text-blue-400" 
          : "text-gray-400 hover:bg-white/5 hover:text-white"
      )}
    >
      <span className={cn(
        "transition-colors",
        active ? "text-blue-400" : "text-gray-500 group-hover:text-gray-300"
      )}>
        {icon}
      </span>
      <span className="flex-1 text-left truncate">{label}</span>
      {active && <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />}
    </button>
  );
}
