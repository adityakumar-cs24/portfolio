import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BarChart3, RefreshCw } from 'lucide-react';
import ScrollReveal, { ScrollRevealText } from '../components/ui/ScrollReveal';
import { fetchAllDashboardData } from '../services/api';
import OverviewCards from '../components/dashboard/OverviewCards';
import Heatmap from '../components/dashboard/Heatmap';
import PlatformCards from '../components/dashboard/PlatformCards';
import DifficultyChart from '../components/dashboard/Charts/DifficultyChart';
import RatingChart from '../components/dashboard/Charts/RatingChart';
import LanguageChart from '../components/dashboard/Charts/LanguageChart';
import Achievements from '../components/dashboard/Achievements';
import { getCacheTimestamp } from '../services/cache';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchAllDashboardData();
      setData(result);
      const ts = getCacheTimestamp('github_data') || getCacheTimestamp('leetcode_data') || Date.now();
      setLastUpdated(ts);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <main className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm mb-6 transition-colors duration-200"
              style={{ color: 'var(--text-secondary)' }}
            >
              <ArrowLeft size={16} />
              Back to Portfolio
            </Link>
            <div className="flex items-center justify-between flex-wrap gap-4 mb-4">
              <div className="flex items-center gap-3">
                <BarChart3 size={32} style={{ color: 'var(--accent-primary)' }} />
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                  <ScrollRevealText text="Live Coding Statistics" />
                </h1>
              </div>
              <button
                onClick={loadData}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-200 disabled:opacity-50"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-primary)',
                  color: 'var(--text-primary)',
                }}
              >
                <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
                Refresh
              </button>
            </div>
            <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
              Competitive programming journey and coding activity across platforms
            </p>
            {lastUpdated && (
              <p className="text-xs mt-2" style={{ color: 'var(--text-tertiary)' }}>
                Last updated: {new Date(lastUpdated).toLocaleString()}
              </p>
            )}
            <div className="w-16 h-1 mt-4" style={{ backgroundColor: 'var(--accent-primary)' }}></div>
          </div>
        </ScrollReveal>

        {loading && !data && (
          <div className="text-center py-12" style={{ color: 'var(--text-secondary)' }}>
            Loading dashboard data...
          </div>
        )}

        {error && !data && (
          <div
            className="rounded-xl border p-6 text-center"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-primary)',
              color: 'var(--text-secondary)',
            }}
          >
            Error loading data. Some platforms may be unavailable.
          </div>
        )}

        {data && (
          <>
            <OverviewCards data={data} />
            <Heatmap />
            <PlatformCards data={data} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <DifficultyChart data={data} />
              <RatingChart data={data} />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <LanguageChart data={data} />
            </div>
            <Achievements />
            <div className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
              * Some statistics are live from public APIs, others are based on verified profile data. Missing data is shown as N/A.
            </div>
          </>
        )}
      </div>
    </main>
  );
};

export default Dashboard;
