import { useState } from 'react';

const Sidebar = ({
  addNode,
  updateNode,
  deleteNode,
  addEdge,
  deleteEdge,
  nodes,
  edges,
}) => {
  const [nodeLabel, setNodeLabel] = useState('');
  const [editNodeId, setEditNodeId] = useState('');
  const [editNodeLabel, setEditNodeLabel] = useState('');
  const [source, setSource] = useState('');
  const [target, setTarget] = useState('');
  const [deleteNodeId, setDeleteNodeId] = useState('');
  const [deleteEdgeId, setDeleteEdgeId] = useState('');

  const handleAddNode = () => {
    if (!nodeLabel) return;
    addNode(nodeLabel);
    setNodeLabel('');
  };

  const handleUpdateNode = () => {
    if (!editNodeId || !editNodeLabel) return;
    updateNode(editNodeId, editNodeLabel);
    setEditNodeId('');
    setEditNodeLabel('');
  };

  const handleDeleteNode = () => {
    if (!deleteNodeId) return;
    deleteNode(deleteNodeId);
    setDeleteNodeId('');
  };

  const handleAddEdge = () => {
    if (!source || !target) return;
    addEdge(source, target);
    setSource('');
    setTarget('');
  };

  const handleDeleteEdge = () => {
    if (!deleteEdgeId) return;
    deleteEdge(deleteEdgeId);
    setDeleteEdgeId('');
  };

  return (
    <aside style={{ padding: 10, borderRight: '1px solid #ddd', width: 260 }}>
      {/* Add Node */}
      <div>
        <h3>Add Node</h3>
        <input
          type="text"
          placeholder="Node Label"
          value={nodeLabel}
          onChange={(e) => setNodeLabel(e.target.value)}
          style={{ width: '100%', marginBottom: 6 }}
        />
        <button onClick={handleAddNode} style={{ width: '100%' }}>
          Add Node
        </button>
      </div>

      {/* Edit Node */}
      <div style={{ marginTop: 20 }}>
        <h3>Edit Node</h3>
        <select
          value={editNodeId}
          onChange={(e) => setEditNodeId(e.target.value)}
          style={{ width: '100%', marginBottom: 6 }}
        >
          <option value="">Select Node ID</option>
          {nodes.map((node) => (
            <option key={node.id} value={node.id}>
              {node.id}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="New Label"
          value={editNodeLabel}
          onChange={(e) => setEditNodeLabel(e.target.value)}
          style={{ width: '100%', marginBottom: 6 }}
        />
        <button onClick={handleUpdateNode} style={{ width: '100%' }}>
          Update Node
        </button>
      </div>

      {/* Delete Node */}
      <div style={{ marginTop: 20 }}>
        <h3>Delete Node</h3>
        <select
          value={deleteNodeId}
          onChange={(e) => setDeleteNodeId(e.target.value)}
          style={{ width: '100%', marginBottom: 6 }}
        >
          <option value="">Select Node ID</option>
          {nodes.map((node) => (
            <option key={node.id} value={node.id}>
              {node.id}
            </option>
          ))}
        </select>
        <button onClick={handleDeleteNode} style={{ width: '100%' }}>
          Delete Node
        </button>
      </div>

      {/* Add Edge */}
      <div style={{ marginTop: 20 }}>
        <h3>Add Edge</h3>
        <input
          type="text"
          placeholder="Source Node ID"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          style={{ width: '100%', marginBottom: 6 }}
        />
        <input
          type="text"
          placeholder="Target Node ID"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          style={{ width: '100%', marginBottom: 6 }}
        />
        <button onClick={handleAddEdge} style={{ width: '100%' }}>
          Add Edge
        </button>
      </div>

      {/* Delete Edge */}
      <div style={{ marginTop: 20 }}>
        <h3>Delete Edge</h3>
        <select
          value={deleteEdgeId}
          onChange={(e) => setDeleteEdgeId(e.target.value)}
          style={{ width: '100%', marginBottom: 6 }}
        >
          <option value="">Select Edge ID</option>
          {edges.map((edge) => (
            <option key={edge.id} value={edge.id}>
              {edge.id}
            </option>
          ))}
        </select>
        <button onClick={handleDeleteEdge} style={{ width: '100%' }}>
          Delete Edge
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
