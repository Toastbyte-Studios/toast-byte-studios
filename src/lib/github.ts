import { PRODUCTS } from '../data/catalog';

const GITHUB_API = 'https://api.github.com';
const REPO_URL_PATTERN = /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/?$/;

/** A normalised release, merged from a product repo's GitHub releases. */
interface GithubRelease {
  id: number;
  product: string;
  version: string;
  date: string;
  body: string;
  url: string;
  prerelease: boolean;
}

/** A repo to pull release notes from, paired with the product name to display. */
interface ReleaseSource {
  owner: string;
  repo: string;
  product: string;
}

interface RawGithubRelease {
  id: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  html_url: string;
  published_at: string | null;
  created_at: string;
  draft: boolean;
  prerelease: boolean;
}

/**
 * Splits a catalog `repo` URL into owner and repo. Returns null for a missing
 * URL, or one that points at an org root rather than a specific repo.
 */
const parseRepoUrl = (
  url: string | undefined,
): { owner: string; repo: string } | null => {
  const match = url?.match(REPO_URL_PATTERN);
  return match ? { owner: match[1], repo: match[2] } : null;
};

/**
 * Product repos to pull releases from, derived from the product catalog so
 * this list never drifts out of sync with it. A product with no `repo`, or
 * whose `repo` points at the org root rather than a specific repo (no public
 * repo yet), is skipped.
 */
const PRODUCT_RELEASE_SOURCES: ReleaseSource[] = PRODUCTS.flatMap((product) => {
  const parsed = parseRepoUrl(product.repo);
  return parsed ? [{ ...parsed, product: product.name }] : [];
});

/**
 * Repos that ship releases but are not entries in the product catalog.
 *
 * The site itself lives here: its updates belong in the changelog it renders,
 * but it is not a product and should not appear on the products grid, so it
 * is deliberately kept out of the catalog rather than added as an entry.
 *
 * ColdBoot's marketing landing page (coldboot.app) lives here for the same
 * reason: its releases belong in the changelog, but it is a site for a
 * product, not a product of its own.
 */
const EXTRA_RELEASE_SOURCES: ReleaseSource[] = [
  {
    owner: 'Toastbyte-Studios',
    repo: 'toast-byte-studios',
    product: 'Toastbyte.Studio',
  },
  {
    owner: 'Toastbyte-Studios',
    repo: 'coldboot-web',
    product: 'coldboot.app',
  },
];

/** Drops repeats so one repo cannot be fetched, and listed, twice. */
const dedupeSources = (sources: ReleaseSource[]): ReleaseSource[] => {
  const seen = new Set<string>();
  return sources.filter((source) => {
    const key = `${source.owner}/${source.repo}`.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

/** Every repo the changelog pulls from: the products, then the sites. */
const RELEASE_SOURCES: ReleaseSource[] = dedupeSources([
  ...PRODUCT_RELEASE_SOURCES,
  ...EXTRA_RELEASE_SOURCES,
]);

/** Fetches one page of a single repo's releases, newest first. */
const fetchReleasePage = async (
  source: ReleaseSource,
  page: number,
  perPage: number,
): Promise<{ releases: GithubRelease[]; hasMore: boolean }> => {
  const res = await fetch(
    `${GITHUB_API}/repos/${source.owner}/${source.repo}/releases?page=${page}&per_page=${perPage}`,
  );
  if (!res.ok) {
    throw new Error(`GitHub API error for ${source.repo}: ${res.status}`);
  }
  const raw: RawGithubRelease[] = await res.json();
  const releases = raw
    .filter((release) => !release.draft)
    .map((release) => ({
      id: release.id,
      product: source.product,
      version: release.tag_name || release.name || 'Untitled release',
      date: release.published_at ?? release.created_at,
      body: release.body ?? '',
      url: release.html_url,
      prerelease: release.prerelease,
    }));
  return { releases, hasMore: raw.length === perPage };
};

/** A release tag such as 'v1.48.0' or '1.48.0', with the version captured. */
const VERSION_TAG_PATTERN = /^v?(\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?)$/;

/**
 * Fetches the version of a repo's latest release, without the leading 'v'.
 *
 * GitHub's "latest" is the newest release that is neither a draft nor a
 * prerelease. Throws when the request fails (rate limited, no releases, repo
 * renamed) or the tag isn't a version number, so callers can keep a fallback.
 */
const fetchLatestVersion = async (
  owner: string,
  repo: string,
): Promise<string> => {
  const res = await fetch(
    `${GITHUB_API}/repos/${owner}/${repo}/releases/latest`,
  );
  if (!res.ok) {
    throw new Error(`GitHub API error for ${repo}: ${res.status}`);
  }
  const { tag_name: tag }: { tag_name?: string } = await res.json();
  const match = tag?.trim().match(VERSION_TAG_PATTERN);
  if (!match) {
    throw new Error(`Latest release of ${repo} has no version tag: ${tag}`);
  }
  return match[1];
};

export { RELEASE_SOURCES, fetchReleasePage, fetchLatestVersion, parseRepoUrl };
export type { GithubRelease, ReleaseSource };
