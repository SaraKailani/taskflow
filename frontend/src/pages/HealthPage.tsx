import { useEffect, useState } from 'react';
import { getHealthStatus } from '../services/healthService';
import HealthStatus from '../components/HealthStatus';
import type { HealthResponse } from '../types/Health';

export default function HealthPage() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadHealthStatus() {
      setLoading(true);
      setError(null);

      try {
        const healthData = await getHealthStatus();
        setHealth(healthData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }

    loadHealthStatus();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h1>Health Status</h1>
      {health && <HealthStatus health={health} />}
    </div>
  );
}