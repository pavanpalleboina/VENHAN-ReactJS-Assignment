import { useState, useCallback } from 'react';
import {ReactFlow,
  Background,
  Controls,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
} from '@xyflow/react';
import 'reactflow/dist/style.css';
import Sidebar from './components/Sidebar/Sidebar';

const initialNodes = [
  {
    id: '1',
    position: { x: 100, y: 100 },
    data: { label: 'Node 1' },
  },
  {
    id: '2',
    position: { x: 300, y: 100 },
    data: { label: 'Node 2' },
  },
];

const initialEdges = [
  {
    id: 'e1-2',
    source: '1',
    target: '2',
  },
];

function App() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);

  const onNodesChange = useCallback(
    (changes) => setNodes((curr) => applyNodeChanges(changes, curr)),
    []
  );

  const onEdgesChange = useCallback(
    (changes) => setEdges((curr) => applyEdgeChanges(changes, curr)),
    []
  );

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    []
  );

  const addNode = useCallback(
    (label) => {
      const newNode = {
        id: (nodes.length + 1).toString(),
        data: { label },
        position: {
          x: Math.random() * 400,
          y: Math.random() * 400,
        },
      };
      setNodes((nds) => nds.concat(newNode));
    },
    [nodes]
  );

  const updateNode = useCallback((id, label) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === id ? { ...node, data: { ...node.data, label } } : node
      )
    );
  }, []);

  const deleteNode = useCallback(
    (id) => {
      setNodes((nds) => nds.filter((node) => node.id !== id));
      setEdges((eds) => eds.filter((edge) => edge.source !== id && edge.target !== id));
    },
    []
  );

  const deleteEdge = useCallback(
    (id) => setEdges((eds) => eds.filter((edge) => edge.id !== id)),
    []
  );

  const addEdgeCustom = useCallback(
    (source, target) => {
      if (!source || !target) return;

      const newEdge = { id: `e${source}-${target}`, source, target };
      setEdges((eds) => eds.concat(newEdge));
    },
    []
  );

  return (
    <div style={{ display:'flex',height: '100vh', width: '100vw' }}>
      <Sidebar
        addNode={addNode}
        updateNode={updateNode}
        deleteNode={deleteNode}
        addEdge={addEdgeCustom}
        deleteEdge={deleteEdge}
        nodes={nodes}
        edges={edges}
      />
      <div style={{ height: '100vh', width: '100%' }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
        >
          <Background />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}

export default App;
