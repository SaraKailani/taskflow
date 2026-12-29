import type { HealthResponse } from '../types/Health';

interface HealthStatusProps {
  health: HealthResponse;
}

export default function HealthStatus({ health }: HealthStatusProps) {
  return (
    <div>
      <h2>{health.application}</h2>
      <p>Status: {health.status}</p>
      <p>Version: {health.version}</p>
    </div>
  );
}