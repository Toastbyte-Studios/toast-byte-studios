import { useEffect, useState } from 'react';
import { PRODUCTS, withVersion } from '../data/catalog';
import type { Product } from '../types/catalog';
import { fetchLatestVersion, parseRepoUrl } from './github';

/** A product whose version is read live from its repo's latest release. */
interface LiveVersionSource {
  key: string;
  owner: string;
  repo: string;
}

/**
 * Products that opt in to a live version: those with both a `version`
 * (the fallback) and a public repo to read releases from. Everything else
 * renders exactly as the catalog has it, with no request made.
 */
const LIVE_VERSION_SOURCES: LiveVersionSource[] = PRODUCTS.flatMap(
  (product) => {
    if (!product.version) return [];
    const parsed = parseRepoUrl(product.repo);
    return parsed ? [{ key: product.key, ...parsed }] : [];
  },
);

/**
 * One request per repo per page load, shared by every component that asks.
 * A failed request stays cached too, so a rate-limited visitor isn't sent
 * back to GitHub on every navigation; they keep the fallback version.
 */
const versionRequests = new Map<string, Promise<string>>();

const loadLatestVersion = (owner: string, repo: string): Promise<string> => {
  const id = `${owner}/${repo}`.toLowerCase();
  let request = versionRequests.get(id);
  if (!request) {
    request = fetchLatestVersion(owner, repo);
    versionRequests.set(id, request);
  }
  return request;
};

/**
 * The product catalog, with each opted-in product's version replaced by its
 * repo's latest GitHub release once that loads.
 *
 * The first render (and the prerendered HTML) uses the catalog's fallback
 * version, so hydration matches and nothing is ever blank. If GitHub can't be
 * reached, the fallback simply stays.
 */
const useLiveProducts = (): Product[] => {
  const [versions, setVersions] = useState<Record<string, string>>({});

  useEffect(() => {
    let cancelled = false;
    LIVE_VERSION_SOURCES.forEach(({ key, owner, repo }) => {
      loadLatestVersion(owner, repo)
        .then((version) => {
          if (cancelled) return;
          setVersions((prev) =>
            prev[key] === version ? prev : { ...prev, [key]: version },
          );
        })
        .catch(() => {
          // Keep the catalog's fallback version.
        });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return PRODUCTS.map((product) => {
    const live = versions[product.key];
    return live ? (withVersion(product.key, live) ?? product) : product;
  });
};

export { useLiveProducts };
