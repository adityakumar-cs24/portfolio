import { getCache, setCache } from '../cache';
import { codingProfiles } from '../../data/profiles';

const GITHUB_USERNAME = codingProfiles.find(p => p.name === 'GitHub')?.username || 'adityakumar-cs24';

export const fetchGitHubData = async () => {
  const cacheKey = 'github_data';
  const cached = getCache(cacheKey);
  if (cached) return { data: cached, fromCache: true };

  try {
    const userRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
    if (!userRes.ok) throw new Error('GitHub user fetch failed');
    const user = await userRes.json();

    const reposRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=stars`);
    let repos = [];
    if (reposRes.ok) {
      repos = await reposRes.json();
    }

    const languages = {};
    repos.slice(0, 30).forEach(repo => {
      if (repo.language) {
        languages[repo.language] = (languages[repo.language] || 0) + 1;
      }
    });

    const data = {
      profile: {
        name: user.name,
        bio: user.bio,
        avatar: user.avatar_url,
        url: user.html_url,
      },
      stats: {
        publicRepos: user.public_repos,
        followers: user.followers,
        following: user.following,
        stars: repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0),
      },
      languages: Object.entries(languages)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6)
        .map(([name, count]) => ({ name, count })),
      repos: repos.slice(0, 6).map(r => ({
        name: r.name,
        stars: r.stargazers_count,
        language: r.language,
        url: r.html_url,
      })),
    };

    setCache(cacheKey, data, 15);
    return { data, fromCache: false };
  } catch (error) {
    console.error('GitHub fetch error:', error);
    throw error;
  }
};
