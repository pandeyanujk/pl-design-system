import type { HTMLAttributes } from 'react';

export type TeamNewsEventType =
  | 'Funding'
  | 'Launch'
  | 'Partnership'
  | 'Announcement'
  | 'Milestone'
  | 'Other';

export interface TeamNewsCardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onClick'> {
  teamName: string;
  teamLogoSrc?: string;
  teamHref?: string;
  eventType: TeamNewsEventType;
  secondaryTags?: string[];
  dateRelative: string;
  headline: string;
  summary: string;
  sourceDomain: string;
  sourceHref: string;
}
