import { getCache, setCache } from '../cache';
import { codingProfiles } from '../../data/profiles';

const GFG_USERNAME = codingProfiles.find(p => p.name === 'GeeksforGeeks')?.username || 'adityakumarcs24';

export const fetchGFGData = async () => {
  const cacheKey = 'gfg_data';
  const cached = getCache(cacheKey);
  if (cached) return { data: cached, fromCache: true };

  try {
    // GFG doesn't have a reliable public API, return placeholder with profile link
    const data = {
      profile: {
        username: GFG_USERNAME,
        url: `https://www.geeksforgeeks.org/user/${GFG_USERNAME}/`,
      },
      stats: {
        problemsSolved: null,
        codingScore: null,
        instituteRank: null,
      },
      available: false,
    };

    setCache(cacheKey, data, 30);
    return { data, fromCache: false };
  } catch (error) {
    console.error('GFG fetch error:', error);
    throw error;
  }
};
