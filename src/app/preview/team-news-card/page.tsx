// /preview/team-news-card — visual verification of all 6 event-type chip variants

import { TeamNewsCard } from '@components/TeamNewsCard';
import type { TeamNewsEventType } from '@components/TeamNewsCard';

const variants: { eventType: TeamNewsEventType; teamName: string; headline: string; tags: string[]; date: string }[] = [
  { eventType: 'Funding', teamName: 'Filecoin Foundation', headline: 'Filecoin Foundation closes $52M strategic round', tags: ['raise', 'series-b'], date: '2 days ago' },
  { eventType: 'Launch', teamName: 'Lighthouse', headline: 'Lighthouse v2 ships permanent storage for AI agents', tags: ['launch', 'product'], date: '5 days ago' },
  { eventType: 'Partnership', teamName: 'Storacha', headline: 'Storacha + Spheron team up on decentralized compute', tags: ['partner'], date: 'Today' },
  { eventType: 'Announcement', teamName: 'Protocol AI', headline: 'Protocol AI joins the Frontier Model Forum', tags: ['announcement'], date: '1 week ago' },
  { eventType: 'Milestone', teamName: 'Akave', headline: 'Akave crosses 1 PB of indexed cold storage', tags: ['milestone'], date: '3 days ago' },
  { eventType: 'Other', teamName: 'Saturn', headline: 'Saturn quarterly report: Q1 retrospective and roadmap', tags: ['update'], date: '2 weeks ago' },
];

export default function TeamNewsCardPreviewPage() {
  return (
    <main
      style={{
        maxWidth: 960,
        margin: '40px auto',
        padding: '0 24px',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 16,
        fontFamily: 'var(--font-family-primary)',
      }}
    >
      <div style={{ gridColumn: '1 / -1', marginBottom: 8 }}>
        <h1 style={{ fontSize: 24, fontWeight: 600, marginBottom: 4 }}>TeamNewsCard — six event-type variants</h1>
        <p style={{ fontSize: 14, color: 'var(--foreground-neutral-secondary)' }}>
          Funding · Launch · Partnership · Announcement · Milestone · Other
        </p>
      </div>

      {variants.map((v) => (
        <TeamNewsCard
          key={v.eventType}
          teamName={v.teamName}
          teamHref="#"
          eventType={v.eventType}
          secondaryTags={v.tags}
          dateRelative={v.date}
          headline={v.headline}
          summary="A short 1–3 sentence summary of the news item lives here. It line-clamps to three lines and links to the original source domain at the bottom of the card."
          sourceDomain="techcrunch.com"
          sourceHref="https://example.com"
        />
      ))}
    </main>
  );
}
