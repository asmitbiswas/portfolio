export interface ContributionDay {
  readonly date: string;
  readonly count: number;
  readonly level: number;
}

export interface YearContributions {
  readonly total: number;
  readonly contributions: readonly ContributionDay[];
}

export async function fetchYearContributions(
  user: string,
  year: number,
  timeoutMs = 3500
): Promise<YearContributions | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const url = `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(user)}?y=${encodeURIComponent(String(year))}`;
    const res = await fetch(url, {
      cache: 'no-store',
      signal: controller.signal,
    });
    if (!res.ok) return null;

    const data = await res.json();
    if (!Array.isArray(data?.contributions)) return null;

    const contributions: ContributionDay[] = data.contributions.map(
      (entry: { date?: string; count?: number; level?: number }) => ({
        date: String(entry.date ?? ''),
        count: typeof entry.count === 'number' ? entry.count : 0,
        level: typeof entry.level === 'number' ? Math.min(4, Math.max(0, entry.level)) : 0,
      })
    );

    const yearKey = String(year);
    const total =
      typeof data?.total?.[yearKey] === 'number'
        ? data.total[yearKey]
        : contributions.reduce((sum, day) => sum + day.count, 0);

    return { total, contributions };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
