import { getCache, setCache } from '../cache';
import { codingProfiles } from '../../data/profiles';

const AC_USERNAME = codingProfiles.find(p => p.name === 'AtCoder')?.username || 'Adityakumar_cs24';

export const fetchAtCoderData = async () => {
  const cacheKey = 'atcoder_data';
  const cached = getCache(cacheKey);
  if (cached) return { data: cached, fromCache: true };

  try {
    // AtCoder has limited public API access
    const data = {
      profile: {
        username: AC_USERNAME,
        url: `https://atcoder.jp/users/${AC_USERNAME}`,
      },
      stats: {
        rating: 29, // From existing achievements data
        highestRating: null,
      },
      available: true,
      source: 'static',
    };

    setCache(cacheKey, data, 30);
    return { data, fromCache: false };
  } catch (error) {
    console.error('AtCoder fetch error:', error);
    throw error;
  }
};
