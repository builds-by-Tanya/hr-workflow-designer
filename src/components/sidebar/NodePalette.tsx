import type { DragEvent } from 'react';
import { FiPlayCircle, FiCheckSquare, FiUserCheck, FiCpu, FiStopCircle } from 'react-icons/fi';

export const NodePalette = () => {
  const onDragStart = (event: DragEvent<HTMLDivElement>, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        HR Workflow Elements
      </div>
      <div className="node-palette">
        <div className="dnd-node start" onDragStart={(e) => onDragStart(e, 'start')} draggable>
          <FiPlayCircle style={{ color: 'var(--node-start)' }}/> Start
        </div>
        <div className="dnd-node task" onDragStart={(e) => onDragStart(e, 'task')} draggable>
          <FiCheckSquare style={{ color: 'var(--node-task)' }}/> Task
        </div>
        <div className="dnd-node approval" onDragStart={(e) => onDragStart(e, 'approval')} draggable>
          <FiUserCheck style={{ color: 'var(--node-approval)' }}/> Approval
        </div>
        <div className="dnd-node automated" onDragStart={(e) => onDragStart(e, 'automated')} draggable>
          <FiCpu style={{ color: 'var(--node-automated)' }}/> Automated
        </div>
        <div className="dnd-node end" onDragStart={(e) => onDragStart(e, 'end')} draggable>
          <FiStopCircle style={{ color: 'var(--node-end)' }}/> End
        </div>
      </div>
    </div>
  );
};
