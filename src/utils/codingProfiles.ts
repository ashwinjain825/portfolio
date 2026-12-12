import { CompetitiveProfile, competitiveProfiles } from "@/data/personal";

export interface LiveProfileState extends CompetitiveProfile {
  isLive: boolean;
  secondaryMetric?: string;
}

const CACHE_KEY = "aj_live_cp_profiles_v2";
const CACHE_TTL_MS = 10 * 60 * 1000;

async function fetchJsonWithTimeout<T>(url: string, timeoutMs = 7000): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchLeetCode(): Promise<Partial<LiveProfileState>> {
  let solvedData: {
    totalSolved?: number;
    easySolved?: number;
    mediumSolved?: number;
    hardSolved?: number;
    ranking?: number;
  } | null = null;

  try {
    solvedData = await fetchJsonWithTimeout(
      "https://leetcode-api-faisalshohag.vercel.app/ashwinjain8253"
    );
  } catch {
    solvedData = await fetchJsonWithTimeout(
      "https://leetcode-stats.tashif.codes/ashwinjain8253"
    );
  }

  let contestRating: number | undefined;
  let contestAttend: number | undefined;

  try {
    const contestData = await fetchJsonWithTimeout<{
      contestRating?: number;
      contestAttend?: number;
    }>("https://alfa-leetcode-api.onrender.com/ashwinjain8253/contest");
    if (typeof contestData.contestRating === "number") {
      contestRating = Math.round(contestData.contestRating);
    }
    contestAttend = contestData.contestAttend;
  } catch {
    // Contest API optional; solved stats still show live
  }

  const total = solvedData?.totalSolved;
  if (typeof total !== "number") throw new Error("Missing LeetCode totalSolved");

  const easy = solvedData?.easySolved ?? 0;
  const med = solvedData?.mediumSolved ?? 0;
  const hard = solvedData?.hardSolved ?? 0;

  return {
    rating: contestRating ? String(contestRating) : `${total}`,
    rankOrBadge: contestRating
      ? `${total} Solved · ${contestAttend ?? 0} Contests`
      : `${total} Problems Solved`,
    detail: `Easy ${easy} · Medium ${med} · Hard ${hard}${
      solvedData?.ranking ? ` · Rank #${solvedData.ranking.toLocaleString()}` : ""
    }`,
    snapshotNote: "Live via LeetCode API",
    isLive: true,
  };
}

async function fetchCodeChef(): Promise<Partial<LiveProfileState>> {
  const cc = await fetchJsonWithTimeout<{
    success?: boolean;
    currentRating?: number;
    highestRating?: number;
    stars?: string;
    globalRank?: number;
    countryRank?: number;
  }>("https://codechef-api.vercel.app/handle/ashwinjain825");

  if (!cc.success || typeof cc.currentRating !== "number") {
    throw new Error("Invalid CodeChef response");
  }

  return {
    rating: String(cc.currentRating),
    rankOrBadge: `${cc.stars ?? "Coder"} · Peak ${cc.highestRating ?? cc.currentRating}`,
    detail: `Global Rank #${cc.globalRank?.toLocaleString() ?? "—"} · Country #${
      cc.countryRank?.toLocaleString() ?? "—"
    }`,
    snapshotNote: "Live via CodeChef API",
    isLive: true,
  };
}

async function fetchCodeforces(): Promise<Partial<LiveProfileState>> {
  const [infoRes, statusRes] = await Promise.all([
    fetchJsonWithTimeout<{
      status: string;
      result?: Array<{
        rating?: number;
        maxRating?: number;
        rank?: string;
        maxRank?: string;
      }>;
    }>("https://codeforces.com/api/user.info?handles=ashwinjain825"),
    fetchJsonWithTimeout<{
      status: string;
      result?: Array<{
        verdict?: string;
        problem?: { contestId?: number; index?: string };
      }>;
    }>(
      "https://codeforces.com/api/user.status?handle=ashwinjain825&from=1&count=2000"
    ).catch(() => null),
  ]);

  const user = infoRes.result?.[0];
  if (infoRes.status !== "OK" || !user) {
    throw new Error("Invalid Codeforces response");
  }

  let solvedCount: number | null = null;
  if (statusRes?.status === "OK" && Array.isArray(statusRes.result)) {
    const solved = new Set<string>();
    for (const sub of statusRes.result) {
      if (sub.verdict === "OK" && sub.problem) {
        solved.add(`${sub.problem.contestId ?? ""}-${sub.problem.index ?? ""}`);
      }
    }
    solvedCount = solved.size;
  }

  const rankTitle = user.rank
    ? user.rank.charAt(0).toUpperCase() + user.rank.slice(1)
    : "Coder";
  const maxRankTitle = user.maxRank
    ? user.maxRank.charAt(0).toUpperCase() + user.maxRank.slice(1)
    : "Pupil";

  return {
    rating: String(user.rating ?? user.maxRating ?? "—"),
    rankOrBadge: `${rankTitle}${
      solvedCount !== null ? ` · ${solvedCount} Solved` : ""
    }`,
    detail: `Peak Rating ${user.maxRating ?? "—"} (${maxRankTitle})`,
    snapshotNote: "Live via Codeforces API",
    isLive: true,
  };
}

async function fetchGitHub(): Promise<Partial<LiveProfileState>> {
  const [userRes, reposRes, contribRes] = await Promise.all([
    fetchJsonWithTimeout<{
      public_repos?: number;
      followers?: number;
    }>("https://api.github.com/users/ashwinjain825"),
    fetchJsonWithTimeout<Array<{ stargazers_count?: number }>>(
      "https://api.github.com/users/ashwinjain825/repos?per_page=100"
    ).catch(() => []),
    fetchJsonWithTimeout<{ total?: { lastYear?: number } }>(
      "https://github-contributions-api.jogruber.de/v4/ashwinjain825?y=last"
    ).catch(() => null),
  ]);

  if (typeof userRes.public_repos !== "number") {
    throw new Error("Invalid GitHub response");
  }

  const totalStars = Array.isArray(reposRes)
    ? reposRes.reduce((sum, repo) => sum + (repo.stargazers_count ?? 0), 0)
    : 0;
  const lastYearContribs = contribRes?.total?.lastYear;

  return {
    rating:
      typeof lastYearContribs === "number"
        ? String(lastYearContribs)
        : String(userRes.public_repos),
    rankOrBadge:
      typeof lastYearContribs === "number"
        ? `Contributions (1 Yr)`
        : "Public Repositories",
    detail: `${userRes.public_repos} Public Repos · ${totalStars} Stars · ${
      userRes.followers ?? 0
    } Followers`,
    snapshotNote: "Live via GitHub API",
    isLive: true,
  };
}

export function getInitialProfiles(): LiveProfileState[] {
  return competitiveProfiles.map((p) => ({ ...p, isLive: false }));
}

export function readCachedProfiles(): LiveProfileState[] | null {
  if (typeof sessionStorage === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      ts: number;
      profiles: LiveProfileState[];
    };
    if (Date.now() - parsed.ts > CACHE_TTL_MS) return null;
    if (!Array.isArray(parsed.profiles)) return null;
    return parsed.profiles;
  } catch {
    return null;
  }
}

export async function fetchAllCodingProfiles(
  force = false
): Promise<LiveProfileState[]> {
  if (!force) {
    const cached = readCachedProfiles();
    if (cached) return cached;
  }

  const base = getInitialProfiles();

  const [lc, cc, cf, gh] = await Promise.allSettled([
    fetchLeetCode(),
    fetchCodeChef(),
    fetchCodeforces(),
    fetchGitHub(),
  ]);

  const patchById: Record<
    string,
    PromiseSettledResult<Partial<LiveProfileState>>
  > = {
    leetcode: lc,
    codechef: cc,
    codeforces: cf,
    github: gh,
  };

  const merged = base.map((item) => {
    const result = patchById[item.id];
    if (result && result.status === "fulfilled") {
      return { ...item, ...result.value, isLive: true };
    }
    return item;
  });

  if (typeof sessionStorage !== "undefined") {
    try {
      sessionStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ ts: Date.now(), profiles: merged })
      );
    } catch {
      // Ignore quota errors
    }
  }

  return merged;
}
