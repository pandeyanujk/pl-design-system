import type { ReactNode } from 'react';

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
  badge?: number;
}

export interface NavBarProps {
  logo?: ReactNode;
  logoHref?: string;
  items?: NavItem[];
  searchPlaceholder?: string;
  onSearch?: (query: string) => void;
  notificationCount?: number;
  onNotificationClick?: () => void;
  avatar?: string;
  /** @deprecated Avatar computes initials from `userName` automatically. Will be removed in a future cleanup pass. */
  avatarFallback?: string;
  userName?: string;
  onAvatarClick?: () => void;
  onMenuClick?: () => void;
  actions?: ReactNode;
  /** When false, hides bell + avatar and renders `unauthActions` instead. Defaults to true. */
  authed?: boolean;
  /** Slot for sign-in/sign-up buttons (or anything else) rendered on the right when `authed` is false. */
  unauthActions?: ReactNode;
  className?: string;
}
