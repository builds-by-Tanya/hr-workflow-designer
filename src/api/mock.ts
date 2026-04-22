import type { AppNode, SimulationStep, WorkflowSchema } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const mockActions = [
  { id: 'send_email', label: 'Send Email', params: ['recipient', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['templateId'] },
  { id: 'update_jira', label: 'Update Jira Ticket', params: ['status'] },
];

export const fetchAutomatedActions = async () => {
  return new Promise<typeof mockActions>((resolve) => {
    setTimeout(() => resolve(mockActions), 300);
  });
};

export const simulateWorkflow = async (workflow: WorkflowSchema): Promise<SimulationStep[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const { nodes, edges } = workflow;
      const startNode = nodes.find(n => n.type === 'start');
      
      if (!startNode) {
        return reject(new Error('Simulation failed: Workflow must contain exactly one Start node.'));
      }

      const steps: SimulationStep[] = [];
      let currentNode: AppNode | undefined = startNode;
      const visited = new Set<string>();

      // Simple BFS/Topological execution simulation
      while (currentNode) {
        if (visited.has(currentNode.id)) {
          steps.push({
            id: uuidv4(),
            nodeId: currentNode.id,
            nodeType: currentNode.type || 'unknown',
            status: 'failed',
            message: `Cyclic dependency detected at ${currentNode.data.label}`,
            timestamp: new Date().toISOString()
          });
          break;
        }

        visited.add(currentNode.id);
        steps.push({
          id: uuidv4(),
          nodeId: currentNode.id,
          nodeType: currentNode.type || 'unknown',
          status: 'completed',
          message: `Executed: ${currentNode.data.label} (${currentNode.type})`,
          timestamp: new Date().toISOString()
        });

        // For this simple prototype, follow the first outgoing edge
        const outgoingEdge = edges.find(e => e.source === currentNode?.id);
        if (outgoingEdge) {
          currentNode = nodes.find(n => n.id === outgoingEdge.target);
        } else {
          currentNode = undefined;
        }
      }

      resolve(steps);
    }, 800);
  });
};
