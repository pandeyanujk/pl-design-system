import type { TeamNewsEventType } from '@components/TeamNewsCard';

export const mockUser = { name: 'John' };

export type FocusAreaId = 'all' | 'digital-human-rights' | 'economies-governance' | 'ai-robotics' | 'neurotech';

export interface CTAItem {
  id: string;
  title: string;
  description: string;
  authHref: string;
  authCtaLabel: string;
  iconEmoji: string;
  gated: boolean;
}

export const mockCTAItems: CTAItem[] = [
  {
    id: 'connect',
    title: 'Connect with members and teams',
    description: 'Connect with 700+ teams and members across the network.',
    authHref: '/templates/member-directory',
    authCtaLabel: 'Browse the Directory →',
    iconEmoji: '👥',
    gated: false,
  },
  {
    id: 'office-hours',
    title: 'Book Office Hours',
    description: 'Book office hours with experienced founders and operators.',
    authHref: '/templates/member-directory?hasOfficeHours=true',
    authCtaLabel: 'Find office hours →',
    iconEmoji: '📅',
    gated: false,
  },
  {
    id: 'jobs',
    title: 'Get job alerts',
    description: 'Get notified when roles open across the network.',
    authHref: '#',
    authCtaLabel: 'See open roles →',
    iconEmoji: '💼',
    gated: false,
  },
  {
    id: 'events',
    title: 'Meet at network gatherings',
    description: 'Connect with members at IRL events across the network.',
    authHref: '#',
    authCtaLabel: 'Browse events →',
    iconEmoji: '📍',
    gated: false,
  },
  {
    id: 'forum',
    title: 'Interact on the Forum',
    description: "Discuss what you're building with the rest of the network.",
    authHref: '/templates/forum',
    authCtaLabel: 'Visit the Forum →',
    iconEmoji: '💬',
    gated: true,
  },
  {
    id: 'deals',
    title: 'Find software deals',
    description: 'Access exclusive software deals for founders.',
    authHref: '/templates/deals',
    authCtaLabel: 'Browse deals →',
    iconEmoji: '🏷️',
    gated: true,
  },
  {
    id: 'guides',
    title: 'Founder guides + experts',
    description: 'Read founder guides and book time with domain experts.',
    authHref: '#',
    authCtaLabel: 'View guides →',
    iconEmoji: '📖',
    gated: true,
  },
];

export const mockFocusAreas = [
  {
    id: 'fa-1',
    title: 'Digital Human Rights',
    description: 'Building a foundation of freedom and safety in the digital age',
    teams: 396,
    projects: 40,
    logoUrls: ['https://placehold.co/24x24', 'https://placehold.co/24x24'],
  },
  {
    id: 'fa-2',
    title: 'Economies & Governance',
    description: 'Creating more efficient and equitable structures for global progress',
    teams: 98,
    projects: 7,
    logoUrls: [],
  },
  {
    id: 'fa-3',
    title: 'AI & Robotics',
    description: 'Advancing AI, robotics, and emerging fields with responsibility',
    teams: 123,
    projects: 2,
    logoUrls: [],
  },
  {
    id: 'fa-4',
    title: 'Neurotech',
    description: 'Ensuring responsible advancement in neurotech and related disciplines',
    teams: 22,
    projects: 5,
    logoUrls: [],
  },
];

export interface TeamNewsItem {
  id: string;
  focusAreaId: Exclude<FocusAreaId, 'all'>;
  teamName: string;
  teamHref: string;
  eventType: TeamNewsEventType;
  secondaryTags: string[];
  dateRelative: string;
  dateGroup: 'Today' | 'This week' | 'Earlier';
  headline: string;
  summary: string;
  sourceDomain: string;
  sourceHref: string;
}

export const mockTeamNews: TeamNewsItem[] = [
  {
    id: 'n-1',
    focusAreaId: 'economies-governance',
    teamName: 'Filecoin Foundation',
    teamHref: '#',
    eventType: 'Funding',
    secondaryTags: ['raise', 'strategic'],
    dateRelative: '4 hours ago',
    dateGroup: 'Today',
    headline: 'Filecoin Foundation closes $52M strategic round led by a16z crypto',
    summary:
      'The round will fuel research into decentralized storage primitives and accelerate ecosystem grants. New backers join existing investors a16z and Sequoia.',
    sourceDomain: 'techcrunch.com',
    sourceHref: 'https://example.com',
  },
  {
    id: 'n-2',
    focusAreaId: 'ai-robotics',
    teamName: 'Lighthouse',
    teamHref: '#',
    eventType: 'Launch',
    secondaryTags: ['launch', 'product'],
    dateRelative: '8 hours ago',
    dateGroup: 'Today',
    headline: 'Lighthouse v2 ships permanent storage for AI agents',
    summary:
      'The release adds long-term key/value persistence with cryptographic provenance, designed for autonomous agent workloads. Available today to all paid tiers.',
    sourceDomain: 'github.com',
    sourceHref: 'https://example.com',
  },
  {
    id: 'n-3',
    focusAreaId: 'digital-human-rights',
    teamName: 'Privy',
    teamHref: '#',
    eventType: 'Announcement',
    secondaryTags: ['announcement'],
    dateRelative: 'Yesterday',
    dateGroup: 'This week',
    headline: 'Privy joins the Global Network Initiative as a founding tech partner',
    summary:
      'Membership commits Privy to GNI principles around free expression and privacy. The team will publish its first transparency report later this quarter.',
    sourceDomain: 'blog.privy.io',
    sourceHref: 'https://example.com',
  },
  {
    id: 'n-4',
    focusAreaId: 'ai-robotics',
    teamName: 'Storacha',
    teamHref: '#',
    eventType: 'Partnership',
    secondaryTags: ['partner'],
    dateRelative: '2 days ago',
    dateGroup: 'This week',
    headline: 'Storacha and Spheron partner on decentralized GPU compute',
    summary:
      'The integration lets Storacha clients spin up Spheron-hosted GPUs from within their existing dashboard, paid in native FIL or USDC.',
    sourceDomain: 'storacha.network',
    sourceHref: 'https://example.com',
  },
  {
    id: 'n-5',
    focusAreaId: 'neurotech',
    teamName: 'Synchron',
    teamHref: '#',
    eventType: 'Milestone',
    secondaryTags: ['milestone', 'clinical'],
    dateRelative: '3 days ago',
    dateGroup: 'This week',
    headline: 'Synchron BCI surpasses 10,000 cumulative implant hours in trial',
    summary:
      'The COMMAND trial reached a key safety milestone with no serious adverse events across the enrolled cohort. Phase II expansion planned for Q3.',
    sourceDomain: 'synchron.com',
    sourceHref: 'https://example.com',
  },
  {
    id: 'n-6',
    focusAreaId: 'economies-governance',
    teamName: 'Stellar Development Foundation',
    teamHref: '#',
    eventType: 'Announcement',
    secondaryTags: ['announcement'],
    dateRelative: '4 days ago',
    dateGroup: 'This week',
    headline: 'SDF publishes new framework for cross-border CBDC interop',
    summary:
      'The whitepaper proposes a settlement bridge protocol that abstracts over CBDC ledgers. Pilots with two central banks are slated for late 2026.',
    sourceDomain: 'stellar.org',
    sourceHref: 'https://example.com',
  },
  {
    id: 'n-7',
    focusAreaId: 'digital-human-rights',
    teamName: 'Session',
    teamHref: '#',
    eventType: 'Launch',
    secondaryTags: ['launch', 'mobile'],
    dateRelative: '5 days ago',
    dateGroup: 'This week',
    headline: 'Session launches end-to-end encrypted group calls on iOS',
    summary:
      'The release brings privacy-preserving group calling to mobile, with metadata-resistant routing built on the Lokinet relay layer.',
    sourceDomain: 'getsession.org',
    sourceHref: 'https://example.com',
  },
  {
    id: 'n-8',
    focusAreaId: 'ai-robotics',
    teamName: 'Adept AI',
    teamHref: '#',
    eventType: 'Funding',
    secondaryTags: ['raise', 'series-c'],
    dateRelative: '1 week ago',
    dateGroup: 'Earlier',
    headline: 'Adept AI raises $350M Series C to ship its agent platform',
    summary:
      'Adept will use the funds to scale model training infrastructure and expand its developer relations team. General Catalyst led the round.',
    sourceDomain: 'forbes.com',
    sourceHref: 'https://example.com',
  },
  {
    id: 'n-9',
    focusAreaId: 'neurotech',
    teamName: 'Neurable',
    teamHref: '#',
    eventType: 'Launch',
    secondaryTags: ['launch', 'consumer'],
    dateRelative: '2 weeks ago',
    dateGroup: 'Earlier',
    headline: 'Neurable ships MW75 Neuro consumer EEG headphones',
    summary:
      'The first mass-market consumer EEG headphones land in retail this month. Companion app tracks focus state in real time.',
    sourceDomain: 'theverge.com',
    sourceHref: 'https://example.com',
  },
  {
    id: 'n-10',
    focusAreaId: 'digital-human-rights',
    teamName: 'Brave',
    teamHref: '#',
    eventType: 'Milestone',
    secondaryTags: ['milestone', 'users'],
    dateRelative: '2 weeks ago',
    dateGroup: 'Earlier',
    headline: 'Brave Search surpasses 1B independent queries served',
    summary:
      "An independent index — not a Google or Bing wrapper — now serves a billion queries. Brave's CTO writes about what it took.",
    sourceDomain: 'brave.com',
    sourceHref: 'https://example.com',
  },
  {
    id: 'n-11',
    focusAreaId: 'economies-governance',
    teamName: 'GoodDollar',
    teamHref: '#',
    eventType: 'Partnership',
    secondaryTags: ['partner', 'ubi'],
    dateRelative: '3 weeks ago',
    dateGroup: 'Earlier',
    headline: 'GoodDollar partners with Worldcoin on Sybil-resistant UBI distribution',
    summary:
      'Worldcoin\'s World ID will plug into GoodDollar\'s claim flow, reducing fraud on the protocol\'s daily UBI mint.',
    sourceDomain: 'gooddollar.org',
    sourceHref: 'https://example.com',
  },
  {
    id: 'n-12',
    focusAreaId: 'ai-robotics',
    teamName: 'Figure',
    teamHref: '#',
    eventType: 'Other',
    secondaryTags: ['update'],
    dateRelative: '3 weeks ago',
    dateGroup: 'Earlier',
    headline: 'Figure publishes Q1 humanoid robotics roadmap',
    summary:
      "Q1 retrospective covers the Figure 02 production ramp, BMW pilot expansion, and next-gen actuator R&D. A roadmap for Q2–Q4 is included.",
    sourceDomain: 'figure.ai',
    sourceHref: 'https://example.com',
  },
];
