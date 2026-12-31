import type { APIRoute } from 'astro';
import { profile } from '../../data/profile';

const QUERY = `
  query($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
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
        total: profile.fallbackContributions,
        hasToken: false,
        source: 'fallback',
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
        variables: { login: profile.githubUser },
      }),
    });

    const json = await res.json();
    const total =
      json?.data?.user?.contributionsCollection?.contributionCalendar
        ?.totalContributions ?? profile.fallbackContributions;

    return new Response(
      JSON.stringify({
        total,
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
        total: profile.fallbackContributions,
        hasToken: true,
        source: 'fallback',
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};
