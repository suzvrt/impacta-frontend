import { useState, useEffect } from 'react';
import { moderationApi, ModerationStats } from '../services/moderationApi';
import { authService } from '../services/authApi';

export const useModerationStats = () => {
  const [stats, setStats] = useState<ModerationStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    // Only fetch if user is admin
    if (!authService.isAuthenticated()) return;
    
    const user = authService.getCurrentUser();
    if (!user || (user.role !== 'admin' && user.role !== 'super_admin')) return;

    try {
      setLoading(true);
      setError(null);
      const data = await moderationApi.getModerationStats();
      setStats(data);
    } catch (err) {
      console.error('Error fetching moderation stats:', err);
      setError('Failed to fetch moderation stats');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    
    // Refresh stats every 30 seconds for real-time updates
    const interval = setInterval(fetchStats, 30000);
    
    return () => clearInterval(interval);
  }, []);

  return {
    stats,
    loading,
    error,
    refresh: fetchStats
  };
}; 