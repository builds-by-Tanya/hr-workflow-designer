import { useState } from 'react';
import { simulateWorkflow } from '../api/mock';
import type { SimulationStep, WorkflowSchema } from '../types';

export const useSimulation = () => {
  const [logs, setLogs] = useState<SimulationStep[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runSimulation = async (workflow: WorkflowSchema) => {
    setIsRunning(true);
    setError(null);
    setLogs([]);

    try {
      const result = await simulateWorkflow(workflow);
      setLogs(result);
    } catch (err: any) {
      setError(err.message || 'Simulation failed');
    } finally {
      setIsRunning(false);
    }
  };

  return { logs, isRunning, error, runSimulation, setLogs };
};
