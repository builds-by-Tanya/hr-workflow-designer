import type { Node, Edge } from '@xyflow/react';

// Common node properties
export type BaseNodeData = {
  label: string;
};

// Node: Task
export type TaskNodeData = BaseNodeData & {
  description: string;
  assignee: string;
  dueDate: string;
};

// Node: Approval
export type ApprovalNodeData = BaseNodeData & {
  approverRole: string;
  threshold: number;
};

// Node: Automated
export type AutomatedNodeData = BaseNodeData & {
  actionId: string;
  parameters: Record<string, string>;
};

// A discriminated union over type wouldn't work perfectly inside generic Node<...>, 
// so we'll be flexible to allow casting when we render specific nodes.
export type AppNodeData = BaseNodeData | TaskNodeData | ApprovalNodeData | AutomatedNodeData;

export type AppNode = Node<AppNodeData, string>;

// Schema for execution/simulation
export interface WorkflowSchema {
  nodes: AppNode[];
  edges: Edge[];
}

export interface SimulationStep {
  id: string;
  nodeId: string;
  nodeType: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  message: string;
  timestamp: string;
}
