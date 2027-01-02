import type { APIRoute } from 'astro';
import { profile } from '../../data/profile';

const SESSION_YEAR = 2027;
const FROM_DATE = `${SESSION_YEAR}-01-01T00:00:00Z`;
const TO_DATE = `${SESSION_YEAR}-12-31T23:59:59Z`;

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
  const token = import.meta.env.GITHUB_TOKEN ?? process.env.GITHUB_TOKEN;

  if (!token) {
    return new Response(
      JSON.stringify({
        year: SESSION_YEAR,
        total: null,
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
          from: FROM_DATE,
          to: TO_DATE,
        },
      }),
    });

    const json = await res.json();
    const calendar = json?.data?.user?.contributionsCollection?.contributionCalendar;
    const total = calendar?.totalContributions ?? null;
    const weeks = calendar?.weeks ?? null;

    return new Response(
      JSON.stringify({
        year: SESSION_YEAR,
        total,
        weeks,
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
        year: SESSION_YEAR,
        total: null,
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
