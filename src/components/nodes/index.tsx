import { Handle, Position } from '@xyflow/react';
import type { AppNodeData, TaskNodeData, ApprovalNodeData, AutomatedNodeData } from '../../types';
import { FiPlayCircle, FiCheckSquare, FiUserCheck, FiCpu, FiStopCircle } from 'react-icons/fi';

const NodeWrapper = ({ 
  title, 
  icon, 
  type, 
  selected, 
  children,
  hasInput = true,
  hasOutput = true
}: { 
  title: string; 
  icon: React.ReactNode; 
  type: string; 
  selected: boolean; 
  children?: React.ReactNode;
  hasInput?: boolean;
  hasOutput?: boolean;
}) => (
  <div className={`custom-node ${selected ? 'selected' : ''}`}>
    {hasInput && <Handle type="target" position={Position.Left} />}
    <div className={`node-header ${type}`}>
      {icon}
      <span>{title}</span>
    </div>
    {children && <div className="node-body">{children}</div>}
    {hasOutput && <Handle type="source" position={Position.Right} />}
  </div>
);

type NodePropsType<T> = { data: T; selected?: boolean };

export const StartNode = ({ data, selected }: NodePropsType<AppNodeData>) => (
  <NodeWrapper title={data.label || 'Start'} icon={<FiPlayCircle />} type="start" selected={!!selected} hasInput={false} />
);

export const TaskNode = ({ data, selected }: NodePropsType<TaskNodeData>) => (
  <NodeWrapper title={data.label || 'Task'} icon={<FiCheckSquare />} type="task" selected={!!selected}>
    <div>{data.assignee ? `Assignee: ${data.assignee}` : 'Unassigned'}</div>
    {data.dueDate && <div className="node-body-muted">Due: {data.dueDate}</div>}
  </NodeWrapper>
);

export const ApprovalNode = ({ data, selected }: NodePropsType<ApprovalNodeData>) => (
  <NodeWrapper title={data.label || 'Approval'} icon={<FiUserCheck />} type="approval" selected={!!selected}>
    <div>Role: {data.approverRole || 'Any'}</div>
    <div className="node-body-muted">Threshold: {data.threshold || 1}</div>
  </NodeWrapper>
);

export const AutomatedNode = ({ data, selected }: NodePropsType<AutomatedNodeData>) => (
  <NodeWrapper title={data.label || 'Automated'} icon={<FiCpu />} type="automated" selected={!!selected}>
    <div>Action: {data.actionId || 'None'}</div>
  </NodeWrapper>
);

export const EndNode = ({ data, selected }: NodePropsType<AppNodeData>) => (
  <NodeWrapper title={data.label || 'End'} icon={<FiStopCircle />} type="end" selected={!!selected} hasOutput={false} />
);

export const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
};
