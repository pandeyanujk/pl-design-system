'use client';

import { useMemo, useState } from 'react';
import clsx from 'clsx';
import { NavBar } from '@components/NavBar';
import { Badge } from '@components/Badge';
import { Button } from '@components/Button';
import { FocusAreaCard } from '@components/FocusAreaCard';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@components/Tabs';
import { TeamNewsCard } from '@components/TeamNewsCard';
import { EmptyState } from '@components/EmptyState';
import {
  mockUser,
  mockCTAItems,
  mockFocusAreas,
  mockTeamNews,
  FocusAreaId,
} from './mock-data';
import styles from './HomeMockup.module.scss';

export interface HomeMockupProps {
  /** When false, renders the unauth state (no role-gated cards, "Sign in" CTAs, no avatar). */
  authed?: boolean;
  /** Auth state only: which role-gated cards are visible. Defaults to all true. */
  rbac?: { forum: boolean; deals: boolean; guides: boolean };
}

const navItems = [
  { label: 'Directory', href: '#' },
  { label: 'Events', href: '#' },
  { label: 'Forum', href: '#' },
  { label: 'Demo Day', href: '#' },
  { label: 'More', href: '#' },
];

const tabs: { id: FocusAreaId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'digital-human-rights', label: 'Digital Human Rights' },
  { id: 'economies-governance', label: 'Economies & Governance' },
  { id: 'ai-robotics', label: 'AI & Robotics' },
  { id: 'neurotech', label: 'Neurotech' },
];

const focusAreaTeamCount: Record<Exclude<FocusAreaId, 'all'>, number> = {
  'digital-human-rights': 396,
  'economies-governance': 98,
  'ai-robotics': 123,
  neurotech: 22,
};

export function HomeMockup({ authed = true, rbac }: HomeMockupProps) {
  const visibleCTAs = useMemo(() => {
    if (!authed) return mockCTAItems.filter((c) => !c.gated);
    if (!rbac) return mockCTAItems;
    return mockCTAItems.filter(
      (c) =>
        !c.gated ||
        (c.id === 'forum' && rbac.forum) ||
        (c.id === 'deals' && rbac.deals) ||
        (c.id === 'guides' && rbac.guides),
    );
  }, [authed, rbac]);

  const universalCards = visibleCTAs.filter((c) => !c.gated);
  const gatedCards = visibleCTAs.filter((c) => c.gated);

  return (
    <div className={styles.root}>
      <NavBar
        items={navItems}
        authed={authed}
        userName={authed ? mockUser.name : undefined}
        avatar={authed ? 'https://i.pravatar.cc/64?img=11' : undefined}
        notificationCount={authed ? 3 : 0}
        unauthActions={
          !authed && (
            <>
              <Button variant="neutral" styleType="border" size="sm">
                Sign up
              </Button>
              <Button variant="primary" styleType="fill" size="sm">
                Sign in
              </Button>
            </>
          )
        }
      />

      <main className={styles.main}>
        {/* Welcome to LabOS module */}
        <section className={styles.welcome}>
          {authed ? (
            <h2 className={styles.welcomeTitleAuth}>Quick actions</h2>
          ) : (
            <>
              <h1 className={styles.welcomeTitle}>Welcome to LabOS</h1>
              <p className={styles.welcomeSubtitle}>
                The operating layer for the Protocol Labs network.
              </p>
            </>
          )}

          <div className={styles.welcomeRow}>
            {universalCards.map((item) => (
              <WelcomeCard key={item.id} item={item} authed={authed} />
            ))}
          </div>

          {authed && gatedCards.length > 0 && (
            <div className={clsx(styles.welcomeRow, styles.welcomeRowGated)}>
              {gatedCards.map((item) => (
                <WelcomeCard key={item.id} item={item} authed={authed} />
              ))}
            </div>
          )}
        </section>

        {/* Focus Areas (preserved) */}
        <section className={styles.section}>
          <div className={styles.focusAreasHeader}>
            <h2 className={styles.sectionTitle}>Focus Areas</h2>
            <p className={styles.sectionDesc}>
              <a href="#" className={styles.inlineLink}>Protocol Labs&apos; vision</a> for the future is built on four core focus areas that aim to harness humanity&apos;s potential for good, navigate potential pitfalls, and ensure a future where technology empowers humanity.
            </p>
          </div>

          <div className={styles.focusAreaGrid}>
            {mockFocusAreas.map((area) => (
              <FocusAreaCard
                key={area.id}
                title={area.title}
                description={area.description}
                teamCount={area.teams}
                projectCount={area.projects}
                href="#"
              />
            ))}
          </div>
        </section>

        {/* Team News (new) */}
        <TeamNewsSection authed={authed} />
      </main>
    </div>
  );
}

function WelcomeCard({
  item,
  authed,
}: {
  item: (typeof mockCTAItems)[number];
  authed: boolean;
}) {
  return (
    <div className={styles.welcomeCard}>
      <div className={styles.welcomeIcon} aria-hidden>
        {item.iconEmoji}
      </div>
      <div className={styles.welcomeContent}>
        <div className={styles.welcomeCardTitle}>{item.title}</div>
        <p className={styles.welcomeCardDesc}>{item.description}</p>
      </div>
      <div className={styles.welcomeCardCta}>
        {authed ? (
          <a href={item.authHref} className={styles.welcomeLinkCta}>
            {item.authCtaLabel}
          </a>
        ) : (
          <Button variant="primary" styleType="fill" size="sm" fullWidth>
            Sign in
          </Button>
        )}
      </div>
    </div>
  );
}

function TeamNewsSection({ authed }: { authed: boolean }) {
  const [activeTab, setActiveTab] = useState<FocusAreaId>('all');

  const groupedByDate = useMemo(() => {
    const filtered =
      activeTab === 'all'
        ? mockTeamNews
        : mockTeamNews.filter((n) => n.focusAreaId === activeTab);

    return {
      Today: filtered.filter((n) => n.dateGroup === 'Today'),
      'This week': filtered.filter((n) => n.dateGroup === 'This week'),
      Earlier: filtered.filter((n) => n.dateGroup === 'Earlier'),
      total: filtered.length,
    };
  }, [activeTab]);

  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>Team News</h2>
      <p className={styles.sectionDesc}>
        Recent news from teams across the network — funding, launches, partnerships, milestones.
      </p>

      <Tabs
        variant="line"
        value={activeTab}
        onValueChange={(v) => setActiveTab(v as FocusAreaId)}
      >
        <TabsList className={styles.tabsList}>
          {tabs.map((t) => (
            <TabsTrigger key={t.id} value={t.id}>
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((t) => (
          <TabsContent key={t.id} value={t.id} className={styles.tabsContent}>
            {groupedByDate.total === 0 ? (
              <EmptyState
                title={`No recent team news in ${t.label}.`}
                description={
                  t.id !== 'all' && t.id in focusAreaTeamCount
                    ? `Browse ${focusAreaTeamCount[t.id as Exclude<FocusAreaId, 'all'>]} teams →`
                    : 'Check back later.'
                }
              />
            ) : (
              <>
                {(['Today', 'This week', 'Earlier'] as const).map((bucket) => {
                  const items = groupedByDate[bucket];
                  if (items.length === 0) return null;
                  return (
                    <div key={bucket} className={styles.dateGroup}>
                      <h3 className={styles.dateGroupLabel}>{bucket}</h3>
                      <div className={styles.newsGrid}>
                        {items.map((n) => (
                          <TeamNewsCard
                            key={n.id}
                            teamName={n.teamName}
                            teamHref={n.teamHref}
                            eventType={n.eventType}
                            secondaryTags={n.secondaryTags}
                            dateRelative={n.dateRelative}
                            headline={n.headline}
                            summary={n.summary}
                            sourceDomain={n.sourceDomain}
                            sourceHref={n.sourceHref}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
                <div className={styles.loadMore}>
                  <Button variant="neutral" styleType="border" size="md">
                    Load more
                  </Button>
                </div>
              </>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
