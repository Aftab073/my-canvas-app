import React from 'react';
import { Handle, Position } from 'reactflow';
import { NodeResizer } from '@reactflow/node-resizer';
import '@reactflow/node-resizer/dist/style.css';

const ShapeNode = ({ selected, data, isConnectable }) => {
  const label = data?.label || 'New Shape';

  const borderColor = selected ? '#4f46e5' : 'var(--node-border)';
  const boxShadow = selected
    ? '0 8px 18px rgba(15,23,42,0.45)'
    : '0 4px 10px rgba(15,23,42,0.35)';

  return (
    <div
      className="relative rounded-xl px-4 py-3 text-sm cursor-move transition-all duration-200"
      style={{
        background: 'var(--node-bg)',
        color: 'var(--node-text)',
        border: `1px solid ${borderColor}`,
        boxShadow,
      }}
    >
      {/* Resize handles – visible only when selected */}
      <NodeResizer
        minWidth={140}
        minHeight={48}
        isVisible={selected}
        lineClassName="border-indigo-400"
        handleClassName="bg-indigo-500 border border-white"
      />

      {/* TOP handle (target) */}
      <Handle
        type="target"
        position={Position.Top}
        isConnectable={isConnectable}
        className="!bg-slate-400"
        style={{
          width: 10,
          height: 10,
          borderRadius: '999px',
          border: '1px solid #0f172a',
          zIndex: 20,
        }}
      />

      {/* Content */}
      <div className="flex flex-col gap-1 pointer-events-none">
        <span className="font-semibold text-sm truncate">{label}</span>
        <span className="text-xs opacity-70">Canvas shape node</span>
      </div>

      {/* BOTTOM handle (source) */}
      <Handle
        type="source"
        position={Position.Bottom}
        isConnectable={isConnectable}
        className="!bg-slate-400"
        style={{
          width: 10,
          height: 10,
          borderRadius: '999px',
          border: '1px solid #0f172a',
          zIndex: 20,
        }}
      />
    </div>
  );
};

export default ShapeNode;
