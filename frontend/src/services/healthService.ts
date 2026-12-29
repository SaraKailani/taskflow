import type { HealthResponse } from '../types/Health';

export async function getHealthStatus(): Promise<HealthResponse> {
  const response = await fetch('/api/health');

  if (!response.ok) {
    throw new Error(`Failed to fetch health status: ${response.status}`);
  }

  return response.json();
}