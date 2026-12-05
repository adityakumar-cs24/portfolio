import { getCache, setCache } from '../cache';
import { codingProfiles } from '../../data/profiles';

const CF_USERNAME = codingProfiles.find(p => p.name === 'Codeforces')?.username || 'Adityakumar_cs24';

export const fetchCodeforcesData = async () => {
  const cacheKey = 'codeforces_data';
  const cached = getCache(cacheKey);
  if (cached) return { data: cached, fromCache: true };

  try {
    const [userRes, ratingRes] = await Promise.all([
      fetch(`https://codeforces.com/api/user.info?handles=${CF_USERNAME}`),
      fetch(`https://codeforces.com/api/user.rating?handle=${CF_USERNAME}`)
    ]);

    if (!userRes.ok) throw new Error('Codeforces user fetch failed');
    const userData = await userRes.json();
    const user = userData.result?.[0];

    let ratingHistory = [];
    if (ratingRes.ok) {
      const ratingData = await ratingRes.json();
      ratingHistory = (ratingData.result || []).slice(-20).map(r => ({
        contest: r.contestName,
        rating: r.newRating,
        date: new Date(r.ratingUpdateTimeSeconds * 1000).toISOString().split('T')[0]
      }));
    }

    const data = {
      profile: {
        handle: user?.handle,
        avatar: user?.avatar,
        url: `https://codeforces.com/profile/${CF_USERNAME}`,
        rank: user?.rank,
        maxRank: user?.maxRank,
      },
      stats: {
        rating: user?.rating || null,
        maxRating: user?.maxRating || null,
        contribution: user?.contribution || 0,
        friendOfCount: user?.friendOfCount || 0,
      },
      ratingHistory,
    };

    setCache(cacheKey, data, 15);
    return { data, fromCache: false };
  } catch (error) {
    console.error('Codeforces fetch error:', error);
    throw error;
  }
};
