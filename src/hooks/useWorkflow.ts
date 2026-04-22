import { useCallback, useState } from 'react';
import { 
  addEdge, 
  applyEdgeChanges, 
  applyNodeChanges,
} from '@xyflow/react';
import type { Edge, OnNodesChange, OnEdgesChange, OnConnect, NodeChange } from '@xyflow/react';
import type { AppNode, AppNodeData } from '../types';
import { v4 as uuidv4 } from 'uuid';

const initialNodes: AppNode[] = [
  { id: '1', type: 'start', position: { x: 100, y: 150 }, data: { label: 'Onboarding Start' } }
];

export const useWorkflow = () => {
  const [nodes, setNodes] = useState<AppNode[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [selectedNode, setSelectedNode] = useState<AppNode | null>(null);

  const onNodesChange: OnNodesChange<AppNode> = useCallback(
    (changes) => {
      setNodes((nds) => {
        const nextNodes = applyNodeChanges(changes, nds);
        
        // update selected node if it changed
        const selectedInfo = changes.find(c => c.type === 'select' && (c as any).selected);
        if (selectedInfo && 'id' in selectedInfo) {
          const node = nextNodes.find(n => n.id === selectedInfo.id);
          if (node) setSelectedNode(node);
        } else if (changes.some(c => c.type === 'select' && !(c as any).selected)) {
          const deselectedInfo = changes.find(c => c.type === 'select' && !(c as any).selected);
          if (deselectedInfo && 'id' in deselectedInfo && deselectedInfo.id === selectedNode?.id) {
              setSelectedNode(null);
          }
        }
        return nextNodes;
      });
    },
    [selectedNode]
  );

  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  const onConnect: OnConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    []
  );

  const addNode = (type: string, position: { x: number; y: number }) => {
    if (type === 'start' && nodes.some(n => n.type === 'start')) {
      alert('Only one Start node is allowed.');
      return;
    }

    const newNode: AppNode = {
      id: uuidv4(),
      type,
      position,
      data: { label: `New ${type}` } as AppNodeData
    };

    setNodes(nds => [...nds, newNode]);
  };

  const updateNodeData = (id: string, data: Partial<AppNodeData>) => {
    setNodes(nds => [...nds].map(node => {
      if (node.id === id) {
        const updatedNode = { ...node, data: { ...node.data, ...data } };
        if (selectedNode?.id === id) setSelectedNode(updatedNode);
        return updatedNode;
      }
      return node;
    }));
  };

  const deleteNode = (id: string) => {
    setNodes(nds => nds.filter(n => n.id !== id));
    setEdges(eds => eds.filter(e => e.source !== id && e.target !== id));
    if (selectedNode?.id === id) setSelectedNode(null);
  };

  return {
    nodes,
    edges,
    selectedNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    updateNodeData,
    deleteNode,
    setNodes,
    setSelectedNode
  };
};
