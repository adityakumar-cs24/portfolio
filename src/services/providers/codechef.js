import { getCache, setCache } from '../cache';
import { codingProfiles } from '../../data/profiles';

const CC_USERNAME = codingProfiles.find(p => p.name === 'CodeChef')?.username || 'aditya_kumar24';

export const fetchCodeChefData = async () => {
  const cacheKey = 'codechef_data';
  const cached = getCache(cacheKey);
  if (cached) return { data: cached, fromCache: true };

  try {
    // CodeChef API is unreliable; return basic structure
    const data = {
      profile: {
        username: CC_USERNAME,
        url: `https://www.codechef.com/users/${CC_USERNAME}`,
      },
      stats: {
        rating: 722, // From existing achievements data
        stars: '1★',
        highestRating: null,
      },
      available: true,
      source: 'static',
    };

    setCache(cacheKey, data, 30);
    return { data, fromCache: false };
  } catch (error) {
    console.error('CodeChef fetch error:', error);
    throw error;
  }
};
