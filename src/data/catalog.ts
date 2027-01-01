import type { Product, Principle, Contact } from '../types/catalog';

/**
 * The studio product catalog.
 *
 * NOTE ON ACCURACY: entries carry a `verified` flag. GitAll and ColdBoot
 * have been confirmed accurate. Alley Admin is placeholder copy carried over
 * from the design comp — the prose reads as real, so check every figure,
 * version string and status line before launch.
 *
 * Each product's `status` is the single source of truth for that product's
 * state. It is set once per entry below and then threaded automatically into
 * `facts` (as the "Status" row) and into `meta` (wherever a `{status}` token
 * appears) — change `status` here and every place it is displayed updates
 * with it.
 *
 * A product with a public `repo` can also carry a `version`: the last known
 * release. It fills the "Version" fact and any `{version}` token in `meta`,
 * and the site swaps in the repo's latest GitHub release once it loads (see
 * `useLiveProducts`). The value here is only the fallback for when GitHub
 * can't be reached, and what a crawler sees in the prerendered HTML.
 */
const RAW_PRODUCTS: Product[] = [
  {
    key: 'gitall',
    name: 'GitAll',
    dot: '#2dd4bf',
    status: 'Live',
    kind: 'Developer tool · Web',
    domain: 'gitall.app',
    site: 'https://gitall.app',
    repo: 'https://github.com/Toastbyte-Studios/git-all',
    blurb:
      'Every git contribution graph you have, merged into one heatmap. GitHub, GitLab, Bitbucket and Gitea/Forgejo — side by side or combined.',
    // Fallback only: the live version comes from the repo's latest release.
    version: '1.48.0',
    meta: 'Free · no required login · v{version}',
    lede: 'Contribution history is scattered across four platforms and none of them will show you the others. GitAll merges them into a single heatmap. See your contributions side by side, or combined into one graph of everything at once.',
    shot: 'screenshot: unified heatmap',
    embed: {
      href: 'https://gitall.app/u/jason-shprintz?utm_source=embed&utm_medium=referral&utm_campaign=heatmap',
      src: 'https://gitall.app/embed/u/jason-shprintz.svg',
      alt: 'Contribution heatmap',
    },
    features: [
      {
        n: '01',
        title: 'Four platforms',
        body: 'GitHub, GitLab and Bitbucket today; Gitea/Forgejo, including Codeberg, next.',
      },
      {
        n: '02',
        title: 'No account required',
        body: 'Public profile data is read anonymously. No sign-up, no tokens, no OAuth screen.',
      },
      {
        n: '03',
        title: 'Two views',
        body: 'Separate heatmaps per platform, or one integrated graph of everything at once.',
      },
      {
        n: '04',
        title: 'Embeddable',
        body: 'Generate a snippet and drop the combined graph into a README or personal site.',
      },
    ],
    facts: [
      { k: 'Price', v: 'Free' },
      { k: 'Platform', v: 'Web' },
      { k: 'Source', v: 'Public' },
    ],
    verified: true,
  },
  {
    // Formerly TOAST. The old /product/toast URL is aliased to this key in
    // LEGACY_PRODUCT_KEYS below, and 301-redirected in public/_redirects.
    key: 'coldboot',
    // One word, as on coldboot.app and in the app itself. "Cold boot" is a
    // computing term that owns its search results; the one-word name is the
    // only spelling that stands out.
    name: 'ColdBoot',
    dot: '#C4622D',
    status: 'Live on iOS',
    kind: 'Preparedness · iPhone & iPad, Android soon',
    domain: 'coldboot.app',
    site: 'https://coldboot.app',
    // No repo: ColdBoot's source is private, so there's no public repo to
    // link or read releases from.
    blurb:
      'An offline-first preparedness app with maps, guides, references and field utilities that keep working with no signal.',
    meta: '{status} · Android coming soon',
    lede: 'An offline-first emergency preparedness toolkit for hikers, preppers and anyone who would rather be ready. Maps, guides, references and utilities that keep working when the network does not.',
    shot: 'screenshot: offline map view',
    // Apple ID 6815011151 from App Store Connect (App Information → Apple ID).
    // Same link as coldboot.app; check it opens the live listing before launch.
    appStore: 'https://apps.apple.com/app/id6815011151',
    screenshot: {
      light: '/assets/images/ColdBootHomeLight.webp',
      dark: '/assets/images/ColdBootHomeDark.webp',
      alt: 'ColdBoot home screen: sunset time, pressure, moon phase and GPS status above the list of modules',
      width: 720,
      height: 1558,
    },
    features: [
      // Checked against the ColdBoot app at v1.28.0: constants.ts for the
      // tools, src/data/*.json for the 199 reference guides, and
      // services/proConfig.ts for what Pro adds.
      {
        n: '01',
        title: 'Offline maps',
        body: 'Download map areas while you have signal, then navigate with compass, waypoints and track recording with none.',
      },
      {
        n: '02',
        title: 'Field references',
        body: 'Nearly 200 guides on first aid, survival, knots and weather, plus radio frequencies, Morse code and ground-to-air signals — stored on device and searchable.',
      },
      {
        n: '03',
        title: 'Utilities',
        body: 'Flashlight with SOS, digital whistle, unit conversion, grid references and sun times, gathered in one place.',
      },
      {
        n: '04',
        title: 'Nothing to sign into',
        body: 'No account. Notes, checklists, supplies and downloaded maps stay on the device, and backups are files you keep.',
      },
    ],
    facts: [
      // Launch facts as Jason set them (go-live checklist): US App Store only
      // at launch on Jan 19, 2027, and ColdBoot Pro is a one-time $19.99
      // in-app purchase. The $9.99 founder price (until Feb 18) is left to
      // coldboot.app, so this page doesn't need a change when it ends.
      { k: 'Platform', v: 'iPhone · iPad · Android soon' },
      { k: 'Availability', v: 'US App Store' },
      { k: 'Price', v: 'Free · Pro $19.99 one-time' },
      { k: 'Connectivity', v: 'Offline-first' },
      { k: 'Account', v: 'Not required' },
    ],
    verified: true,
  },
  {
    // PLACEHOLDER COPY — confirm before launch.
    key: 'alley',
    name: 'Alley Admin',
    dot: '#d97706',
    status: 'In Development',
    kind: 'Operations · Web',
    domain: 'alleyadmin.app',
    site: 'https://alleyadmin.app',
    repo: 'https://github.com/Toastbyte-Studios/alley-admin',
    blurb:
      'An administration console for running a league: rosters, schedules, scoring and the paperwork around them, in one interface built for the person on the desk.',
    meta: '{status} · early access list open',
    lede: 'League administration without the spreadsheet sprawl. Rosters, schedules, scoring and reporting in one console, designed around the work of actually running a season.',
    shot: 'screenshot: season dashboard',
    features: [
      {
        n: '01',
        title: 'Rosters and schedules',
        body: 'Teams, players and fixtures kept in one place, with a history you can audit.',
      },
      {
        n: '02',
        title: 'Scoring',
        body: 'Enter results once and let standings, records and reports follow.',
      },
      {
        n: '03',
        title: 'Built for the desk',
        body: 'Dense, keyboard-friendly screens for people entering data all evening.',
      },
      {
        n: '04',
        title: 'Export anything',
        body: 'Everything on screen leaves as CSV — the data stays yours.',
      },
    ],
    facts: [
      { k: 'Platform', v: 'Web' },
      { k: 'Access', v: 'Early access list' },
      { k: 'Launch', v: 'TBA' },
    ],
    verified: false,
  },
];

/**
 * Retired product keys mapped to their current key, so URLs from before a
 * rename (e.g. /product/toast, #/product/toast) keep resolving.
 */
const LEGACY_PRODUCT_KEYS: Record<string, string> = {
  toast: 'coldboot',
};

/**
 * Threads a product's `status` and `version` into its `meta` tokens and its
 * facts table, with "Status" first and "Version" (when known) second.
 */
const resolveProduct = (
  product: Product,
  version: string | undefined = product.version,
): Product => ({
  ...product,
  version,
  meta: product.meta
    .replace(/\{status\}/g, () => product.status)
    .replace(/\{version\}/g, () => version ?? ''),
  facts: [
    { k: 'Status', v: product.status },
    ...(version ? [{ k: 'Version', v: version }] : []),
    ...product.facts.filter((f) => f.k !== 'Status' && f.k !== 'Version'),
  ],
});

const PRODUCTS: Product[] = RAW_PRODUCTS.map((product) =>
  resolveProduct(product),
);

/**
 * The product with `key`, re-resolved with a newer `version` (e.g. one read
 * live from GitHub). Returns undefined for an unknown key.
 */
const withVersion = (key: string, version: string): Product | undefined => {
  const raw = RAW_PRODUCTS.find((product) => product.key === key);
  return raw && resolveProduct(raw, version);
};

/** Studio principles shown on the studio page. */
const PRINCIPLES: Principle[] = [
  {
    title: 'Stay fluid',
    body: 'Technology changes, we should too. We are not married to any platform, language or framework. We use the right tool for the job, and we change it when a better one comes along.',
  },
  {
    title: 'No account theatre',
    body: 'We ask for a login when there is data to protect, and not before.',
  },
  {
    title: 'Say the real timeline',
    body: 'Dates get published when we believe them. “Coming soon” means we are not ready to commit to one.',
  },
  {
    title: 'Ship, then maintain',
    body: 'A release is the start of the obligation, not the end of it. Every product here is still supported.',
  },
];

/** Contact routes shown on the support page. */
const CONTACTS: Contact[] = [
  {
    k: 'General and press',
    v: 'info@toastbyte.studio',
    href: 'mailto:info@toastbyte.studio',
  },
  {
    k: 'Product support',
    v: 'support@toastbyte.studio',
    href: 'mailto:support@toastbyte.studio',
  },
  {
    k: 'GitAll issues',
    v: 'github.com/Toastbyte-Studios/git-all',
    href: 'https://github.com/Toastbyte-Studios/git-all/issues',
  },
  {
    k: 'Organization',
    v: 'github.com/Toastbyte-Studios',
    href: 'https://github.com/Toastbyte-Studios',
  },
];

export { PRODUCTS, PRINCIPLES, CONTACTS, LEGACY_PRODUCT_KEYS, withVersion };
