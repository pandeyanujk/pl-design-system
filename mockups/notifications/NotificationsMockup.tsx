'use client';

import { useMemo, useState } from 'react';
import clsx from 'clsx';
import { NavBar } from '@components/NavBar';
import { Button } from '@components/Button';
import { Badge } from '@components/Badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@components/Tabs';
import { ForumPostCard } from '@components/ForumPostCard';
import { EmptyState } from '@components/EmptyState';
import { mockNotifications, NotificationCategory, NotificationBucket } from './mock-data';
import styles from './NotificationsMockup.module.scss';

type Filter = 'All' | NotificationCategory;

const filters: Filter[] = ['All', 'Forum', 'Features', 'System'];
const buckets: NotificationBucket[] = ['Today', 'Yesterday', 'This week', 'Earlier'];

const categoryBadgeColor: Record<NotificationCategory, 'blue' | 'green' | 'gray'> = {
  Forum: 'blue',
  Features: 'green',
  System: 'gray',
};

const navItems = [
  { label: 'Directory', href: '#' },
  { label: 'Events', href: '#' },
  { label: 'Forum', href: '#' },
  { label: 'Demo Day', href: '#' },
  { label: 'More', href: '#' },
];

export function NotificationsMockup() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All');

  const grouped = useMemo(() => {
    const filtered =
      activeFilter === 'All'
        ? mockNotifications
        : mockNotifications.filter((n) => n.category === activeFilter);

    const byBucket = Object.fromEntries(buckets.map((b) => [b, [] as typeof mockNotifications])) as Record<
      NotificationBucket,
      typeof mockNotifications
    >;
    filtered.forEach((n) => byBucket[n.bucket].push(n));
    return { byBucket, total: filtered.length };
  }, [activeFilter]);

  return (
    <div className={styles.root}>
      <NavBar
        items={navItems}
        userName="John"
        avatar="https://i.pravatar.cc/64?img=11"
        notificationCount={3}
      />

      <main className={styles.main}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Updates</h1>
            <p className={styles.subtitle}>Full history of network activity, features, and system messages.</p>
          </div>
          <Button variant="neutral" styleType="border" size="md">
            Mark all as read
          </Button>
        </div>

        <Tabs variant="line" value={activeFilter} onValueChange={(v) => setActiveFilter(v as Filter)}>
          <TabsList className={styles.tabsList}>
            {filters.map((f) => (
              <TabsTrigger key={f} value={f}>
                {f}
              </TabsTrigger>
            ))}
          </TabsList>

          {filters.map((f) => (
            <TabsContent key={f} value={f} className={styles.tabsContent}>
              {grouped.total === 0 ? (
                <EmptyState
                  title="You're all caught up."
                  description="No updates to show in this category."
                  primaryAction={
                    <a href="/templates/home" className={styles.emptyLink}>
                      Back to /home →
                    </a>
                  }
                />
              ) : (
                buckets.map((bucket) => {
                  const items = grouped.byBucket[bucket];
                  if (items.length === 0) return null;
                  return (
                    <div key={bucket} className={styles.bucket}>
                      <h2 className={styles.bucketLabel}>{bucket}</h2>
                      <div className={styles.list}>
                        {items.map((n) => (
                          <div key={n.id} className={styles.item}>
                            <div className={styles.itemHeader}>
                              <Badge color={categoryBadgeColor[n.category]} styleType="light" size="sm">
                                {n.category}
                              </Badge>
                              <span className={styles.itemTime}>{n.timeAgo}</span>
                            </div>
                            <ForumPostCard
                              title={n.title}
                              excerpt={n.excerpt}
                              authorName={n.authorName}
                              authorAvatar={n.authorAvatar}
                              authorRole={n.authorRole}
                              viewCount={n.viewCount}
                              likeCount={n.likeCount}
                              commentCount={n.commentCount}
                              href={n.href}
                              className={styles.card}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })
              )}
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </div>
  );
}
