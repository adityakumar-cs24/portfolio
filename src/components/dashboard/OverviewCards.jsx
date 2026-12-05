import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Github, Code, Trophy, Star, GitBranch, Users } from 'lucide-react';

const OverviewCards = ({ data }) => {
  const cards = [
    {
      title: 'GitHub Repos',
      value: data.github?.data?.stats?.publicRepos || 0,
      icon: GitBranch,
      source: 'GitHub',
      color: '#333',
    },
    {
      title: 'GitHub Stars',
      value: data.github?.data?.stats?.stars || 0,
      icon: Star,
      source: 'GitHub',
      color: '#f59e0b',
    },
    {
      title: 'GitHub Followers',
      value: data.github?.data?.stats?.followers || 0,
      icon: Users,
      source: 'GitHub',
      color: '#6366f1',
    },
    {
      title: 'LeetCode Solved',
      value: data.leetcode?.data?.stats?.totalSolved || 0,
      icon: Code,
      source: 'LeetCode',
      color: '#FFA116',
    },
    {
      title: 'LeetCode Rating',
      value: data.leetcode?.data?.contest?.rating || 'N/A',
      icon: Trophy,
      source: 'LeetCode',
      color: '#FFA116',
    },
    {
      title: 'Codeforces Rating',
      value: data.codeforces?.data?.stats?.rating || 'N/A',
      icon: Trophy,
      source: 'Codeforces',
      color: '#1F8ACB',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <Motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="rounded-xl border p-4"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-primary)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <Icon size={20} style={{ color: card.color }} />
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ color: 'var(--text-tertiary)', backgroundColor: 'var(--bg-tertiary)' }}>
                {card.source}
              </span>
            </div>
            <div className="text-2xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
              {typeof card.value === 'number' ? card.value.toLocaleString() : card.value}
            </div>
            <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              {card.title}
            </div>
          </Motion.div>
        );
      })}
    </div>
  );
};

export default OverviewCards;
