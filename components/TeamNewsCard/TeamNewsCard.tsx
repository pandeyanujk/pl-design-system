'use client';

import clsx from 'clsx';
import type { TeamNewsCardProps, TeamNewsEventType } from './TeamNewsCard.types';
import styles from './TeamNewsCard.module.scss';

const eventTypeStyle: Record<TeamNewsEventType, string> = {
  Funding: styles.chipFunding,
  Launch: styles.chipLaunch,
  Partnership: styles.chipPartnership,
  Announcement: styles.chipAnnouncement,
  Milestone: styles.chipMilestone,
  Other: styles.chipOther,
};

export function TeamNewsCard({
  teamName,
  teamLogoSrc,
  teamHref,
  eventType,
  secondaryTags = [],
  dateRelative,
  headline,
  summary,
  sourceDomain,
  sourceHref,
  className,
  ...props
}: TeamNewsCardProps) {
  return (
    <article className={clsx(styles.root, className)} {...props}>
      <header className={styles.header}>
        <a
          href={teamHref ?? '#'}
          className={styles.team}
          onClick={(e) => e.stopPropagation()}
        >
          {teamLogoSrc ? (
            <img src={teamLogoSrc} alt="" className={styles.logo} />
          ) : (
            <span className={styles.logoFallback} aria-hidden>
              {teamName.charAt(0)}
            </span>
          )}
          <span className={styles.teamName}>{teamName}</span>
        </a>
        <div className={styles.metaRight}>
          <span className={clsx(styles.chip, eventTypeStyle[eventType])}>{eventType}</span>
          <span className={styles.date}>{dateRelative}</span>
        </div>
      </header>

      {secondaryTags.length > 0 && (
        <div className={styles.tags}>
          {secondaryTags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>
      )}

      <a href={sourceHref} target="_blank" rel="noopener noreferrer" className={styles.body}>
        <h3 className={styles.headline}>{headline}</h3>
        <p className={styles.summary}>{summary}</p>
      </a>

      <footer className={styles.footer}>
        <a
          href={sourceHref}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.source}
        >
          <span className={styles.sourceDomain}>{sourceDomain}</span>
          <span className={styles.sourceArrow} aria-hidden>→</span>
        </a>
      </footer>
    </article>
  );
}
