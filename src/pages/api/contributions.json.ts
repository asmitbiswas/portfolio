import type { APIRoute } from 'astro';
import { profile } from '../../data/profile';

const LEVEL_MAP: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

const QUERY = `
  query($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

export const GET: APIRoute = async () => {
  const year = profile.sessionYear;
  const from = `${year}-01-01T00:00:00Z`;
  const to = `${year}-12-31T23:59:59Z`;
  const token = import.meta.env.GITHUB_TOKEN ?? process.env.GITHUB_TOKEN;

  if (!token) {
    return new Response(
      JSON.stringify({
        year,
        total: null,
        contributions: [],
        hasToken: false,
        source: 'none',
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }

  try {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'asmitbiswas-portfolio',
      },
      body: JSON.stringify({
        query: QUERY,
        variables: {
          login: profile.githubUser,
          from,
          to,
        },
      }),
    });

    const json = await res.json();
    const calendar = json?.data?.user?.contributionsCollection?.contributionCalendar;
    const total = calendar?.totalContributions ?? null;
    const weeks = Array.isArray(calendar?.weeks) ? calendar.weeks : [];
    const contributions = weeks.flatMap(
      (week: { contributionDays?: { date: string; contributionCount: number; contributionLevel: string }[] }) =>
        (week.contributionDays ?? []).map((day) => ({
          date: day.date,
          count: day.contributionCount,
          level: LEVEL_MAP[day.contributionLevel] ?? 0,
        }))
    );

    return new Response(
      JSON.stringify({
        year,
        total,
        contributions,
        status: res.status,
        hasToken: true,
        source: 'github',
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch {
    return new Response(
      JSON.stringify({
        year,
        total: null,
        contributions: [],
        hasToken: true,
        source: 'error',
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};
