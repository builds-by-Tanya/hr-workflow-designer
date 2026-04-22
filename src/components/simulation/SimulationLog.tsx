import type { SimulationStep } from '../../types';

interface SimulationLogProps {
  logs: SimulationStep[];
  isRunning: boolean;
  onRun: () => void;
}

export const SimulationLog = ({ logs, isRunning, onRun }: SimulationLogProps) => {
  return (
    <div className="panel-content" style={{ display: 'flex', flexDirection: 'column' }}>
      <button 
        className="btn" 
        onClick={onRun} 
        disabled={isRunning}
      >
        {isRunning ? 'Running Simulation...' : 'Run Workflow Simulation'}
      </button>

      <div style={{ marginTop: 20 }}>
        {logs.length === 0 && !isRunning && (
          <div style={{ color: 'var(--text-muted)', fontSize: 13, textAlign: 'center', marginTop: 40 }}>
            Run the workflow to see true step-by-step evaluation logs.
          </div>
        )}

        {logs.map(log => (
          <div key={log.id} className={`log-item ${log.status}`}>
            <span className="status">{log.status}</span>
            <div>{log.message}</div>
            <div className="log-timestamp">{new Date(log.timestamp).toLocaleTimeString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
