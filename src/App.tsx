import { useState, useCallback, useRef } from 'react';
import { ReactFlow, Background, Controls } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { useWorkflow } from './hooks/useWorkflow';
import { useSimulation } from './hooks/useSimulation';
import { NodePalette } from './components/sidebar/NodePalette';
import { ConfigPanel } from './components/config/ConfigPanel';
import { SimulationLog } from './components/simulation/SimulationLog';
import { nodeTypes } from './components/nodes';

import './index.css';

function App() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { 
    nodes, 
    edges, 
    selectedNode, 
    onNodesChange, 
    onEdgesChange, 
    onConnect, 
    addNode, 
    updateNodeData, 
    deleteNode 
  } = useWorkflow();

  const { logs, isRunning, error, runSimulation } = useSimulation();

  const [activeTab, setActiveTab] = useState<'config' | 'simulation'>('config');
  const [reactFlowInstance, setReactFlowInstance] = useState<any>(null);

  const onDragOver = useCallback((event: any) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: any) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      if (typeof type === 'undefined' || !type) {
        return;
      }

      const position = reactFlowInstance?.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      }) || { x: 100, y: 100 };

      addNode(type, position);
    },
    [reactFlowInstance, addNode]
  );

  return (
    <div className="app-container">
      <NodePalette />
      
      <div className="canvas-container" ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background color="#374151" gap={16} />
          <Controls />
        </ReactFlow>
      </div>

      <div className="properties-panel">
        <div className="panel-tabs">
          <button 
            className={`panel-tab ${activeTab === 'config' ? 'active' : ''}`}
            onClick={() => setActiveTab('config')}
          >
            Configuration
          </button>
          <button 
            className={`panel-tab ${activeTab === 'simulation' ? 'active' : ''}`}
            onClick={() => setActiveTab('simulation')}
          >
            Simulation
          </button>
        </div>

        {activeTab === 'config' && (
          selectedNode ? (
             <ConfigPanel 
               node={selectedNode} 
               onChange={updateNodeData} 
               onDelete={deleteNode} 
             />
          ) : (
            <div className="panel-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: 13, textAlign: 'center' }}>
              Select a node on the canvas to configure its properties.
            </div>
          )
        )}

        {activeTab === 'simulation' && (
           <>
             {error && <div style={{ padding: '12px 16px', background: 'var(--danger)', color: '#fff', fontSize: 12 }}>{error}</div>}
             <SimulationLog 
               logs={logs} 
               isRunning={isRunning} 
               onRun={() => runSimulation({ nodes, edges })} 
             />
           </>
        )}
      </div>
    </div>
  );
}

export default App;
