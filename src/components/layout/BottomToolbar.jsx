import React from 'react';
import { MousePointer2, Hand, Square, Type, Image as ImageIcon, Link, Send } from 'lucide-react';

const BottomToolbar = ({ onAddShape, onShapeDragStart }) => {
  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 z-20 w-full max-w-2xl px-4 pointer-events-none">
      
      {/* Prompt / Hint Area */}
      <div className="w-full bg-white/80 dark:bg-slate-800/90 backdrop-blur-md border border-slate-200 dark:border-slate-700 rounded-xl p-3 shadow-xl pointer-events-auto transition-colors duration-200">
        <div className="flex items-center justify-between">
          <input 
            type="text" 
            placeholder="First select items from the canvas"
            className="bg-transparent text-slate-700 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 text-sm w-full outline-none px-2 font-medium cursor-text"
            readOnly
          />
          <button className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors shadow-sm">
            <Send size={16} />
          </button>
        </div>
      </div>

      {/* Tools Row */}
      <div className="bg-white/80 dark:bg-slate-800/90 backdrop-blur-md border border-slate-200 dark:border-slate-700 rounded-lg p-1.5 flex items-center gap-1 shadow-lg pointer-events-auto transition-colors duration-200">
        <ToolButton icon={<MousePointer2 size={18} />} active />
        <ToolButton icon={<Hand size={18} />} />
        
        <div className="w-px h-6 bg-slate-300 dark:bg-slate-700 mx-1" />
        
        {/* Square: click → add, drag → DnD create */}
        <ToolButton 
          icon={<Square size={18} />} 
          onClick={onAddShape}
          onDragStart={onShapeDragStart}
          draggable={!!onShapeDragStart}
        />
        
        <ToolButton icon={<Type size={18} />} />
        <ToolButton icon={<ImageIcon size={18} />} />
        <ToolButton icon={<Link size={18} />} />
      </div>

    </div>
  );
};

// Helper component for tool buttons
const ToolButton = ({ icon, active, onClick, onDragStart, draggable }) => (
  <button 
    type="button"
    onClick={onClick}
    onDragStart={onDragStart}
    draggable={draggable}
    className={`p-2 rounded-md transition-all ${
      active 
        ? 'bg-indigo-50 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400' 
        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
    }`}
  >
    {icon}
  </button>
);

export default BottomToolbar;
