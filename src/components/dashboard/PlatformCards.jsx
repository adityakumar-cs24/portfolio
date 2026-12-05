import React from 'react';
import { motion as Motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { codingProfiles } from '../../data/profiles';

const PlatformCards = ({ data }) => {
  const platforms = [
    {
      name: 'GitHub',
      profile: codingProfiles.find(p => p.name === 'GitHub'),
      stats: [
        { label: 'Repos', value: data.github?.data?.stats?.publicRepos },
        { label: 'Stars', value: data.github?.data?.stats?.stars },
        { label: 'Followers', value: data.github?.data?.stats?.followers },
      ],
      color: '#333',
    },
    {
      name: 'LeetCode',
      profile: codingProfiles.find(p => p.name === 'LeetCode'),
      stats: [
        { label: 'Solved', value: data.leetcode?.data?.stats?.totalSolved },
        { label: 'Rating', value: data.leetcode?.data?.contest?.rating },
        { label: 'Hard', value: data.leetcode?.data?.stats?.hard },
      ],
      color: '#FFA116',
    },
    {
      name: 'Codeforces',
      profile: codingProfiles.find(p => p.name === 'Codeforces'),
      stats: [
        { label: 'Rating', value: data.codeforces?.data?.stats?.rating },
        { label: 'Max Rating', value: data.codeforces?.data?.stats?.maxRating },
        { label: 'Rank', value: data.codeforces?.data?.profile?.rank },
      ],
      color: '#1F8ACB',
    },
    {
      name: 'GeeksforGeeks',
      profile: codingProfiles.find(p => p.name === 'GeeksforGeeks'),
      stats: [
        { label: 'Problems', value: data.geeksforgeeks?.data?.stats?.problemsSolved || 'N/A' },
        { label: 'Score', value: data.geeksforgeeks?.data?.stats?.codingScore || 'N/A' },
      ],
      color: '#2F8D46',
    },
    {
      name: 'CodeChef',
      profile: codingProfiles.find(p => p.name === 'CodeChef'),
      stats: [
        { label: 'Rating', value: data.codechef?.data?.stats?.rating || 'N/A' },
        { label: 'Stars', value: data.codechef?.data?.stats?.stars || 'N/A' },
      ],
      color: '#5B4638',
    },
    {
      name: 'AtCoder',
      profile: codingProfiles.find(p => p.name === 'AtCoder'),
      stats: [
        { label: 'Rating', value: data.atcoder?.data?.stats?.rating || 'N/A' },
      ],
      color: '#000000',
    },
    {
      name: 'Codolio',
      profile: codingProfiles.find(p => p.name === 'Codolio'),
      stats: [
        { label: 'Profile', value: 'View' },
      ],
      color: '#6366F1',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
      {platforms.map((platform, index) => (
        <Motion.div
          key={platform.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 + index * 0.05 }}
          className="rounded-xl border p-5"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-primary)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
              {platform.name}
            </h3>
            <a
              href={platform.profile?.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg transition-colors duration-200"
              style={{ color: 'var(--text-secondary)' }}
            >
              <ExternalLink size={16} />
            </a>
          </div>
          <div className="space-y-2">
            {platform.stats.map((stat) => (
              <div key={stat.label} className="flex items-center justify-between">
                <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {stat.label}
                </span>
                <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                  {stat.value !== null && stat.value !== undefined ? stat.value : 'N/A'}
                </span>
              </div>
            ))}
          </div>
        </Motion.div>
      ))}
    </div>
  );
};

export default PlatformCards;
