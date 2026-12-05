import { fetchGitHubData } from './providers/github';
import { fetchLeetCodeData, fetchLeetCodeCalendar } from './providers/leetcode';
import { fetchCodeforcesData } from './providers/codeforces';
import { fetchGFGData } from './providers/geeksforgeeks';
import { fetchCodeChefData } from './providers/codechef';
import { fetchAtCoderData } from './providers/atcoder';

export const fetchAllDashboardData = async () => {
  const results = {
    github: null,
    leetcode: null,
    leetcodeCalendar: null,
    codeforces: null,
    geeksforgeeks: null,
    codechef: null,
    atcoder: null,
    errors: {},
    lastUpdated: Date.now(),
  };

  const promises = [
    fetchGitHubData()
      .then(r => { results.github = r; })
      .catch(e => { results.errors.github = e.message; }),
    fetchLeetCodeData()
      .then(r => { results.leetcode = r; })
      .catch(e => { results.errors.leetcode = e.message; }),
    fetchLeetCodeCalendar()
      .then(r => { results.leetcodeCalendar = r; })
      .catch(e => { results.errors.leetcodeCalendar = e.message; }),
    fetchCodeforcesData()
      .then(r => { results.codeforces = r; })
      .catch(e => { results.errors.codeforces = e.message; }),
    fetchGFGData()
      .then(r => { results.geeksforgeeks = r; })
      .catch(e => { results.errors.geeksforgeeks = e.message; }),
    fetchCodeChefData()
      .then(r => { results.codechef = r; })
      .catch(e => { results.errors.codechef = e.message; }),
    fetchAtCoderData()
      .then(r => { results.atcoder = r; })
      .catch(e => { results.errors.atcoder = e.message; }),
  ];

  await Promise.allSettled(promises);
  return results;
};
