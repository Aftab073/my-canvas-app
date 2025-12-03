import React, {
  useState,
  useCallback,
  useEffect,
  useRef,
} from 'react';
import ReactFlow, {
  Controls,
  Background,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
} from 'reactflow';
import 'reactflow/dist/style.css';

import QueryNode from '../nodes/QueryNode';
import ShapeNode from '../nodes/ShapeNode';
import BottomToolbar from '../layout/BottomToolbar';

// Custom node types
const nodeTypes = {
  queryNode: QueryNode,
  shapeNode: ShapeNode,
};

// Initial nodes
const initialNodes = [
  {
    id: '1',
    position: { x: 250, y: 50 },
    data: { label: 'Start Trigger' },
    style: {
      background: 'var(--node-bg)',
      color: 'var(--node-text)',
      border: '1px solid var(--node-border)',
      width: 180,
    },
  },
  {
    id: 'query-1',
    type: 'queryNode',
    position: { x: 200, y: 250 },
    data: {},
  },
];

// Initial edges
const initialEdges = [
  {
    id: 'e1-query',
    source: '1',
    target: 'query-1',
    animated: true,
    style: { stroke: 'var(--edge-color)' },
  },
];

const FlowCanvas = ({ theme }) => {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const reactFlowWrapper = useRef(null);

  // React Flow handlers
  const onNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    [],
  );

  const onEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    [],
  );

  const onConnect = useCallback(
    (params) =>
      setEdges((eds) =>
        addEdge(
          {
            ...params,
            animated: true,
            style: { stroke: 'var(--edge-color)' },
          },
          eds,
        ),
      ),
    [],
  );

  // Click-based "Add Shape"
  const handleAddShape = useCallback(() => {
    setNodes((nds) => {
      const id = `shape-${nds.length + 1}`;
      const position = {
        x: 250 + nds.length * 20,
        y: 400 + nds.length * 20,
      };

      const newNode = {
        id,
        type: 'shapeNode',
        position,
        data: { label: 'New Shape' },
      };

      return [...nds, newNode];
    });
  }, []);

  // Drag start from toolbar
  const onShapeDragStart = useCallback((event) => {
    event.dataTransfer.setData('application/reactflow', 'shapeNode');
    event.dataTransfer.effectAllowed = 'move';
  }, []);

  // React Flow drag-over and drop handlers
  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      if (!type || type !== 'shapeNode') return;
      if (!reactFlowInstance || !reactFlowWrapper.current) return;

      const bounds = reactFlowWrapper.current.getBoundingClientRect();
      const position = reactFlowInstance.project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      setNodes((nds) => {
        const id = `shape-${nds.length + 1}`;
        return [
          ...nds,
          {
            id,
            type: 'shapeNode',
            position,
            data: { label: 'New Shape' },
          },
        ];
      });
    },
    [reactFlowInstance],
  );

  // Delete selected nodes with Delete / Backspace
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== 'Delete' && event.key !== 'Backspace') return;

      let removedIds = [];

      setNodes((nds) => {
        removedIds = nds.filter((n) => n.selected).map((n) => n.id);
        if (!removedIds.length) return nds;
        return nds.filter((n) => !removedIds.includes(n.id));
      });

      if (removedIds.length) {
        setEdges((eds) =>
          eds.filter(
            (e) =>
              !removedIds.includes(e.source) &&
              !removedIds.includes(e.target),
          ),
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Grid color based on theme
  const gridColor = theme === 'dark' ? '#3b4455' : '#d0d7df';

  return (
    <div className="w-full h-full bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      <div
        className="w-full h-full relative"
        ref={reactFlowWrapper}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          fitView
          className="transition-colors duration-200"
          minZoom={0.2}
          maxZoom={4}
        >
          <Background color={gridColor} gap={20} size={1} />
          <Controls className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 fill-slate-600 dark:fill-slate-300 shadow-md" />
        </ReactFlow>

        {/* Floating toolbar overlay */}
        <BottomToolbar
          onAddShape={handleAddShape}
          onShapeDragStart={onShapeDragStart}
        />
      </div>
    </div>
  );
};

export default FlowCanvas;
