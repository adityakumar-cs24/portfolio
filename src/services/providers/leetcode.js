import { getCache, setCache } from '../cache';
import { codingProfiles } from '../../data/profiles';

const LEETCODE_USERNAME = codingProfiles.find(p => p.name === 'LeetCode')?.username || 'Adityakumar_cs24';

export const fetchLeetCodeData = async () => {
  const cacheKey = 'leetcode_data';
  const cached = getCache(cacheKey);
  if (cached) return { data: cached, fromCache: true };

  try {
    const query = `
      query userPublicProfile($username: String!) {
        matchedUser(username: $username) {
          username
          profile {
            ranking
            userAvatar
          }
          submitStats {
            acSubmissionNum {
              difficulty
              count
            }
          }
        }
        userContestRanking(username: $username) {
          rating
          globalRanking
        }
      }
    `;

    const res = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0',
        'Origin': 'https://leetcode.com',
        'Referer': 'https://leetcode.com/'
      },
      body: JSON.stringify({
        query,
        variables: { username: LEETCODE_USERNAME }
      })
    });

    if (!res.ok) throw new Error('LeetCode fetch failed');
    const json = await res.json();
    const user = json.data?.matchedUser;
    const contest = json.data?.userContestRanking;

    const stats = user?.submitStats?.acSubmissionNum || [];
    const total = stats.find(s => s.difficulty === 'All')?.count || 0;
    const easy = stats.find(s => s.difficulty === 'Easy')?.count || 0;
    const medium = stats.find(s => s.difficulty === 'Medium')?.count || 0;
    const hard = stats.find(s => s.difficulty === 'Hard')?.count || 0;

    const data = {
      profile: {
        username: user?.username,
        ranking: user?.profile?.ranking,
        avatar: user?.profile?.userAvatar,
        url: `https://leetcode.com/u/${LEETCODE_USERNAME}/`
      },
      stats: {
        totalSolved: total,
        easy,
        medium,
        hard,
      },
      contest: {
        rating: contest?.rating ? Math.round(contest.rating) : null,
        globalRanking: contest?.globalRanking || null,
      },
    };

    setCache(cacheKey, data, 15);
    return { data, fromCache: false };
  } catch (error) {
    console.error('LeetCode fetch error:', error);
    throw error;
  }
};

export const fetchLeetCodeCalendar = async () => {
  const cacheKey = 'leetcode_calendar';
  const cached = getCache(cacheKey);
  if (cached) return { data: cached, fromCache: true };

  try {
    const res = await fetch('/api/leetcode-calendar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: LEETCODE_USERNAME })
    });
    if (!res.ok) throw new Error('Calendar fetch failed');
    const json = await res.json();
    setCache(cacheKey, json.entries || [], 30);
    return { data: json.entries || [], fromCache: false };
  } catch (error) {
    console.error('LeetCode calendar error:', error);
    throw error;
  }
};
