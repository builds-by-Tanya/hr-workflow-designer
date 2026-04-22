import type { AppNode, TaskNodeData, ApprovalNodeData, AutomatedNodeData } from '../../types';
import { mockActions } from '../../api/mock';

interface ConfigPanelProps {
  node: AppNode;
  onChange: (id: string, data: any) => void;
  onDelete: (id: string) => void;
}

export const ConfigPanel = ({ node, onChange, onDelete }: ConfigPanelProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    onChange(node.id, { [e.target.name]: e.target.value });
  };

  return (
    <div className="panel-content">
      <div className="form-group">
        <label className="form-label">Node Label</label>
        <input 
          className="form-input" 
          name="label" 
          value={node.data.label || ''} 
          onChange={handleChange} 
        />
      </div>

      {node.type === 'task' && (
        <>
          <div className="form-group">
            <label className="form-label">Description</label>
            <input className="form-input" name="description" value={(node.data as TaskNodeData).description || ''} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Assignee</label>
            <input className="form-input" name="assignee" value={(node.data as TaskNodeData).assignee || ''} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Due Date</label>
            <input className="form-input" type="date" name="dueDate" value={(node.data as TaskNodeData).dueDate || ''} onChange={handleChange} />
          </div>
        </>
      )}

      {node.type === 'approval' && (
        <>
           <div className="form-group">
            <label className="form-label">Approver Role</label>
            <select className="form-select" name="approverRole" value={(node.data as ApprovalNodeData).approverRole || ''} onChange={handleChange}>
              <option value="">Select Role...</option>
              <option value="manager">Manager</option>
              <option value="hr">HR Rep</option>
              <option value="director">Director</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Threshold</label>
            <input className="form-input" type="number" min="1" name="threshold" value={(node.data as ApprovalNodeData).threshold || 1} onChange={handleChange} />
          </div>
        </>
      )}

      {node.type === 'automated' && (
        <>
           <div className="form-group">
            <label className="form-label">Action</label>
            <select className="form-select" name="actionId" value={(node.data as AutomatedNodeData).actionId || ''} onChange={handleChange}>
              <option value="">Select Action...</option>
              {mockActions.map(action => (
                <option key={action.id} value={action.id}>{action.label}</option>
              ))}
            </select>
          </div>
        </>
      )}

      <div style={{ marginTop: 32 }}>
        <button className="btn danger" onClick={() => onDelete(node.id)}>Delete Node</button>
      </div>
    </div>
  );
};
