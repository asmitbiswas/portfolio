const GITHUB_USER = "asmitbiswas";

export async function GET() {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` },
    body: JSON.stringify({
      query: `query ($login: String!) {
        user(login: $login) {
          contributionsCollection { contributionCalendar { totalContributions } }
        }
      }`,
      variables: { login: GITHUB_USER },
    }),
    cache: "no-store",
  });
  const json = await res.json();
  const total = json.data?.user?.contributionsCollection.contributionCalendar.totalContributions;

  return Response.json({
    total: total ?? null,
    status: res.status,
    hasToken: Boolean(process.env.GITHUB_TOKEN),
    error: json.errors?.[0]?.message ?? json.message ?? null,
  });
}