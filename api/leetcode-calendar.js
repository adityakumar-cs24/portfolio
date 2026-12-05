export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { username = 'Adityakumar_cs24' } = req.body || {};
    const query = `
      query userCalendar($username: String!) {
        matchedUser(username: $username) {
          userCalendar {
            submissionCalendar
          }
        }
      }
    `;

    const response = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0',
        'Origin': 'https://leetcode.com',
        'Referer': 'https://leetcode.com/'
      },
      body: JSON.stringify({
        query,
        variables: { username }
      })
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: 'Failed to fetch from LeetCode' });
    }

    const data = await response.json();
    const calendarStr = data?.data?.matchedUser?.userCalendar?.submissionCalendar;
    if (!calendarStr) {
      return res.status(404).json({ error: 'No calendar data' });
    }

    const calendarObj = JSON.parse(calendarStr);
    const entries = Object.entries(calendarObj).map(([ts, count]) => ({
      date: new Date(parseInt(ts) * 1000).toISOString().split('T')[0],
      count: count
    }));
    entries.sort((a, b) => a.date.localeCompare(b.date));

    return res.status(200).json({ entries, total: entries.reduce((s, e) => s + e.count, 0) });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
