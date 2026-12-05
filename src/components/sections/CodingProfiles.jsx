import React, { useState, useEffect } from 'react';
import { ExternalLink, Trophy, Code, Target, Award } from 'lucide-react';
import { codingProfiles, achievements } from '../../data/profiles';
import { badges, platforms } from '../../data/badges';
import { SiLeetcode, SiCodeforces, SiCodechef, SiGeeksforgeeks } from 'react-icons/si';
import { FaGithub } from 'react-icons/fa';
import { BsCodeSquare } from 'react-icons/bs';
import { ScrollRevealText } from '../ui/ScrollReveal';

const AtCoderIcon = () => (
  <img
    src="/icons/atcoder.png"
    alt="AtCoder"
    className="w-[18px] h-[18px] object-contain"
  />
);

const CodolioIcon = () => (
  <img
    src="/icons/codolio.png"
    alt="Codolio"
    className="w-[18px] h-[18px] object-contain"
  />
);

const platformIcons = {
  "GitHub": <FaGithub className="text-lg" style={{ color: 'var(--text-primary)' }} />,
  "LeetCode": <SiLeetcode className="text-lg" style={{ color: '#FFA116' }} />,
  "GeeksforGeeks": <SiGeeksforgeeks className="text-lg" style={{ color: '#2F8D46' }} />,
  "Codeforces": <SiCodeforces className="text-lg" style={{ color: '#1F8ACB' }} />,
  "AtCoder": <AtCoderIcon />,
  "CodeChef": <SiCodechef className="text-lg" style={{ color: '#5B4638' }} />,
  "Codolio": <CodolioIcon />
};

const GitHubHeatmap = () => {
  const [heatmapData, setHeatmapData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [rateLimited, setRateLimited] = useState(false);

  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        setError(null);
        setRateLimited(false);
        const response = await fetch('https://github-contributions-api.jogruber.de/v4/adityakumar-cs24?y=last');
        if (response.status === 429) {
          setRateLimited(true);
          setError('rate-limit');
          return;
        }
        if (!response.ok) {
          setError('error');
          return;
        }
        const data = await response.json();
        if (!data || !Array.isArray(data.contributions)) {
          setError('format');
          return;
        }
        setHeatmapData(data);
      } catch {
        setError('network');
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, []);

  const getColorForLevel = (level) => {
    if (level === 0) return 'var(--bg-tertiary)';
    if (level === 1) return 'rgba(167, 139, 250, 0.3)';
    if (level === 2) return 'rgba(167, 139, 250, 0.5)';
    if (level === 3) return 'rgba(167, 139, 250, 0.7)';
    return 'var(--accent-primary)';
  };

  if (loading) {
    return (
      <div className="p-4 text-center" style={{ color: 'var(--text-tertiary)' }}>
        Loading GitHub activity...
      </div>
    );
  }

  if (error) {
    let message = 'GitHub contribution data unavailable';
    if (rateLimited) message = 'GitHub API rate limited. Please try again later.';
    else if (error === 'network') message = 'Network error while loading GitHub contributions.';
    else if (error === 'format') message = 'Unexpected GitHub API response format.';

    return (
      <div className="p-4 text-center border rounded-lg" style={{
        color: 'var(--text-tertiary)',
        borderColor: 'var(--border-secondary)',
        backgroundColor: 'var(--bg-tertiary)'
      }}>
        {message}
      </div>
    );
  }

  if (!heatmapData || !Array.isArray(heatmapData.contributions) || heatmapData.contributions.length === 0) {
    return (
      <div className="p-4 text-center border rounded-lg" style={{
        color: 'var(--text-tertiary)',
        borderColor: 'var(--border-secondary)',
        backgroundColor: 'var(--bg-tertiary)'
      }}>
        No GitHub contribution data available
      </div>
    );
  }

  // Group contributions by week
  const contributions = heatmapData.contributions;
  const weeks = [];
  for (let i = 0; i < contributions.length; i += 7) {
    weeks.push(contributions.slice(i, i + 7));
  }

  const totalContributions = heatmapData.total?.lastYear || contributions.reduce((sum, c) => sum + (c.count || 0), 0);

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[800px] p-2">
        {totalContributions > 0 && (
          <p className="text-xs mb-2" style={{ color: 'var(--text-secondary)' }}>
            {totalContributions} contributions in the last year
          </p>
        )}
        <div className="flex gap-1">
          {weeks.map((week, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-1">
              {week.map((day, dayIndex) => {
                if (!day) {
                  return (
                    <div
                      key={`${weekIndex}-${dayIndex}`}
                      className="w-3 h-3 rounded-sm"
                      style={{
                        backgroundColor: 'transparent',
                        border: '1px solid transparent'
                      }}
                    />
                  );
                }
                const level = typeof day.level === 'number' ? day.level : 0;
                const date = day.date || '';
                const count = typeof day.count === 'number' ? day.count : 0;
                return (
                  <div
                    key={`${weekIndex}-${dayIndex}`}
                    className="w-3 h-3 rounded-sm cursor-help"
                    style={{
                      backgroundColor: getColorForLevel(level),
                      border: level === 0 ? '1px solid var(--border-secondary)' : '1px solid transparent'
                    }}
                    title={`${count} contribution${count !== 1 ? 's' : ''} on ${date}`}
                    aria-label={`${count} contribution${count !== 1 ? 's' : ''} on ${date}`}
                  />
                );
              })}
            </div>
          ))}
        </div>
        <p className="text-xs mt-2" style={{ color: 'var(--text-tertiary)' }}>
          Less ← → More
        </p>
      </div>
    </div>
  );
};

const LeetCodeHeatmap = () => {
  const [heatmapData, setHeatmapData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLeetCodeData = async () => {
      try {
        setError(null);
        // Try reliable API first
        try {
          const res = await fetch('https://leetcode-stats.tashif.codes/Adityakumar_cs24');
          if (res.ok) {
            const json = await res.json();
            const cal = json?.submissionCalendar;
            if (cal && typeof cal === 'object') {
              const entries = Object.entries(cal).map(([ts, count]) => ({
                date: new Date(parseInt(ts) * 1000).toISOString().split('T')[0],
                count: typeof count === 'number' ? count : 0
              }));
              entries.sort((a, b) => a.date.localeCompare(b.date));
              setHeatmapData(entries);
              return;
            }
          }
        } catch {
          // continue to fallback
        }

        const query = `query userCalendar($username: String!) { matchedUser(username: $username) { userCalendar { submissionCalendar } } }`;
        const endpoints = [
          { url: 'https://leetcode.com/graphql', headers: { 'Content-Type': 'application/json', 'User-Agent': 'Mozilla/5.0', 'Origin': 'https://leetcode.com', 'Referer': 'https://leetcode.com/' } },
          { url: 'https://api.allorigins.win/raw?url=' + encodeURIComponent('https://leetcode.com/graphql'), headers: { 'Content-Type': 'application/json' } },
          { url: 'https://corsproxy.io/?' + encodeURIComponent('https://leetcode.com/graphql'), headers: { 'Content-Type': 'application/json' } }
        ];
        let data = null;
        for (const ep of endpoints) {
          try {
            const res = await fetch(ep.url, {
              method: 'POST',
              headers: ep.headers,
              body: JSON.stringify({ query, variables: { username: 'Adityakumar_cs24' } })
            });
            if (res.ok) {
              data = await res.json();
              if (data?.data?.matchedUser?.userCalendar?.submissionCalendar) break;
            }
          } catch {
            continue;
          }
        }
        const cal = data?.data?.matchedUser?.userCalendar?.submissionCalendar;
        if (!cal) throw new Error('No data');
        const obj = typeof cal === 'string' ? JSON.parse(cal) : cal;
        const entries = Object.entries(obj).map(([ts, count]) => ({ date: new Date(parseInt(ts)*1000).toISOString().split('T')[0], count: typeof count === 'number' ? count : 0 }));
        entries.sort((a,b)=>a.date.localeCompare(b.date));
        setHeatmapData(entries);
      } catch {
        setError('error');
      } finally {
        setLoading(false);
      }
    };
    fetchLeetCodeData();
  }, []);

  const getColorForLevel = (level) => {
    if (level === 0) return 'var(--bg-tertiary)';
    if (level === 1) return 'rgba(167, 139, 250, 0.3)';
    if (level === 2) return 'rgba(167, 139, 250, 0.5)';
    if (level === 3) return 'rgba(167, 139, 250, 0.7)';
    return 'var(--accent-primary)';
  };

  const getLevel = (count) => {
    if (!count || count === 0) return 0;
    if (count <= 2) return 1;
    if (count <= 4) return 2;
    if (count <= 6) return 3;
    return 4;
  };

  if (loading) {
    return (
      <div className="p-4 text-center" style={{ color: 'var(--text-tertiary)' }}>
        Loading LeetCode activity...
      </div>
    );
  }

  if (error || !heatmapData || heatmapData.length === 0) {
    return (
      <div className="p-4 text-center border rounded-lg" style={{
        color: 'var(--text-tertiary)',
        borderColor: 'var(--border-secondary)',
        backgroundColor: 'var(--bg-tertiary)'
      }}>
        LeetCode contribution data unavailable
      </div>
    );
  }

  const totalContributions = heatmapData.reduce((sum, d) => sum + (d.count || 0), 0);
  const weeks = [];
  for (let i = 0; i < heatmapData.length; i += 7) {
    weeks.push(heatmapData.slice(i, i + 7));
  }

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[800px] p-2">
        {totalContributions > 0 && (
          <p className="text-xs mb-2" style={{ color: 'var(--text-secondary)' }}>
            {totalContributions} submissions in the last year
          </p>
        )}
        <div className="flex gap-1">
          {weeks.map((week, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-1">
              {week.map((day, dayIndex) => {
                const level = getLevel(day.count);
                return (
                  <div
                    key={`${weekIndex}-${dayIndex}`}
                    className="w-3 h-3 rounded-sm cursor-help"
                    style={{
                      backgroundColor: getColorForLevel(level),
                      border: level === 0 ? '1px solid var(--border-secondary)' : '1px solid transparent'
                    }}
                    title={`${day.count} submission${day.count !== 1 ? 's' : ''} on ${day.date}`}
                    aria-label={`${day.count} submission${day.count !== 1 ? 's' : ''} on ${day.date}`}
                  />
                );
              })}
            </div>
          ))}
        </div>
        <p className="text-xs mt-2" style={{ color: 'var(--text-tertiary)' }}>
          Less ← → More
        </p>
      </div>
    </div>
  );
};

const CodingProfiles = () => {
  const [selectedPlatform, setSelectedPlatform] = useState("All");

  const filteredBadges = selectedPlatform === "All"
    ? badges
    : badges.filter(badge => badge.platform === selectedPlatform);

  return (
    <section id="coding-profiles" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            <ScrollRevealText text="Coding Profiles & Problem Solving" />
          </h2>
          <div className="w-20 h-1 mb-4" style={{ backgroundColor: 'var(--accent-primary)' }}></div>
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
            Consistent practice across multiple platforms
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <div
            className="rounded-xl border p-4 text-center"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-primary)'
            }}
          >
            <Code size={24} className="mx-auto mb-2" style={{ color: 'var(--accent-primary)' }} />
            <div className="text-2xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
              {achievements.problemsSolved}
            </div>
            <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Problems Solved (Total)
            </div>
          </div>

          <div
            className="rounded-xl border p-4 text-center"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-primary)'
            }}
          >
            <Trophy size={24} className="mx-auto mb-2" style={{ color: 'var(--accent-primary)' }} />
            <div className="text-2xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
              {achievements.leetcodeRating}
            </div>
            <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              LeetCode Rating
            </div>
          </div>

          <div
            className="rounded-xl border p-4 text-center"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-primary)'
            }}
          >
            <Target size={24} className="mx-auto mb-2" style={{ color: 'var(--accent-primary)' }} />
            <div className="text-base font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
              {achievements.leetcodeContestRank}
            </div>
            <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Contest Participation
            </div>
          </div>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="text-center p-3 rounded-lg border" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-secondary)' }}>
            <div className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
              Codeforces: {achievements.codeforcesRating}
            </div>
          </div>
          <div className="text-center p-3 rounded-lg border" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-secondary)' }}>
            <div className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
              CodeChef: {achievements.codechefRating}
            </div>
          </div>
          <div className="text-center p-3 rounded-lg border" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-secondary)' }}>
            <div className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
              AtCoder: {achievements.atcoderRating}
            </div>
          </div>
        </div>

        {/* Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div
            className="rounded-xl border p-4 sm:p-6"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-secondary)'
            }}
          >
            <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              GitHub Contributions
            </h3>
            <GitHubHeatmap />
          </div>

          <div
            className="rounded-xl border p-4 sm:p-6"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-secondary)'
            }}
          >
            <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              Problem Solving Activity
            </h3>
            <LeetCodeHeatmap />
          </div>
        </div>

        {/* Coding Profiles Links */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
            Coding Profiles
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {codingProfiles.map((profile, index) => (
              <a
                key={index}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${profile.name} profile of ${profile.username}`}
                className="flex items-center justify-between p-3 rounded-lg border transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-secondary)',
                  color: 'var(--text-primary)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = profile.color + '60';
                  e.currentTarget.style.backgroundColor = 'var(--bg-card-hover)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-secondary)';
                  e.currentTarget.style.backgroundColor = 'var(--bg-card)';
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center">
                    {platformIcons[profile.name] || <BsCodeSquare className="text-lg" />}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium text-sm">{profile.name}</span>
                    <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{profile.username}</span>
                  </div>
                </div>
                <ExternalLink size={16} style={{ color: 'var(--text-tertiary)' }} />
              </a>
            ))}
          </div>
        </div>

        {/* Achievements & Badges */}
        <div>
          <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
            Achievements & Badges
          </h3>
          <p className="text-sm mb-4" style={{ color: 'var(--text-tertiary)' }}>
            {filteredBadges.length} verified badge{filteredBadges.length !== 1 ? 's' : ''} {selectedPlatform !== "All" ? `from ${selectedPlatform}` : 'across platforms'}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {platforms.map((platform) => (
              <button
                key={platform}
                onClick={() => setSelectedPlatform(platform)}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: selectedPlatform === platform ? 'var(--accent-primary)' : 'var(--bg-card)',
                  borderColor: selectedPlatform === platform ? 'var(--accent-primary)' : 'var(--border-primary)',
                  color: selectedPlatform === platform ? '#000000' : 'var(--text-primary)',
                  border: '1px solid',
                  outlineColor: 'var(--accent-primary)'
                }}
                aria-pressed={selectedPlatform === platform}
              >
                {platform}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredBadges.map((badge) => (
              <div
                key={badge.id}
                className="rounded-xl border p-4 transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-secondary)',
                  boxShadow: 'var(--shadow-sm)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-primary)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-secondary)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: 'rgba(167, 139, 250, 0.1)',
                      color: 'var(--accent-primary)',
                      border: '1px solid var(--border-primary)'
                    }}
                  >
                    <Award size={24} aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm mb-1" style={{ color: 'var(--text-primary)' }}>
                      {badge.name}
                    </h4>
                    <p className="text-xs mb-2" style={{ color: 'var(--accent-primary)' }}>
                      {badge.platform}
                    </p>
                    {badge.date && (
                      <p className="text-xs mb-1" style={{ color: 'var(--text-secondary)' }}>
                        {badge.date}
                      </p>
                    )}
                    <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                      {badge.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;
