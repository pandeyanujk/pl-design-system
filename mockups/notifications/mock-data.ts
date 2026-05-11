export type NotificationCategory = 'Forum' | 'Features' | 'System';
export type NotificationBucket = 'Today' | 'Yesterday' | 'This week' | 'Earlier';

export interface NotificationItemData {
  id: string;
  category: NotificationCategory;
  title: string;
  excerpt: string;
  authorName: string;
  authorAvatar?: string;
  authorRole?: string;
  timeAgo: string;
  bucket: NotificationBucket;
  viewCount?: number;
  likeCount?: number;
  commentCount?: number;
  href: string;
}

export const mockNotifications: NotificationItemData[] = [
  {
    id: 'no-1',
    category: 'Forum',
    title: 'Eshan Chordia commented on your post',
    excerpt: 'thank you! appreciate the support!',
    authorName: 'Eshan Chordia',
    authorAvatar: 'https://i.pravatar.cc/64?img=12',
    authorRole: 'Builder',
    timeAgo: '3h ago',
    bucket: 'Today',
    viewCount: 27,
    likeCount: 3,
    commentCount: 3,
    href: '#',
  },
  {
    id: 'no-2',
    category: 'Features',
    title: 'New: Team News on the home page',
    excerpt: 'Catch up on funding rounds, launches, and partnerships across the network from /home — tabbed by focus area.',
    authorName: 'Protocol Labs',
    authorAvatar: 'https://i.pravatar.cc/64?img=15',
    authorRole: 'Network',
    timeAgo: '5h ago',
    bucket: 'Today',
    href: '#',
  },
  {
    id: 'no-3',
    category: 'Forum',
    title: 'Nicholas Anya replied to your thread',
    excerpt: 'Worth checking out the new IPFS retrieval benchmark — the latency wins are real.',
    authorName: 'Nicholas Anya',
    authorAvatar: 'https://i.pravatar.cc/64?img=22',
    authorRole: 'Researcher',
    timeAgo: '1d ago',
    bucket: 'Yesterday',
    viewCount: 64,
    likeCount: 5,
    commentCount: 12,
    href: '#',
  },
  {
    id: 'no-4',
    category: 'System',
    title: 'Office Hours reminder · tomorrow 10:00',
    excerpt: 'You have a 30-min slot booked with Mark Thompson tomorrow. Reschedule from your member profile if needed.',
    authorName: 'LabOS',
    authorRole: 'System',
    timeAgo: '1d ago',
    bucket: 'Yesterday',
    href: '#',
  },
  {
    id: 'no-5',
    category: 'Forum',
    title: 'Aboud Jardaneh started a new discussion',
    excerpt: 'Looking for feedback on a new /home wireframe — Welcome module, Team News tabs, /notifications page.',
    authorName: 'Aboud Jardaneh',
    authorAvatar: 'https://i.pravatar.cc/64?img=8',
    authorRole: 'Polaris',
    timeAgo: '3d ago',
    bucket: 'This week',
    viewCount: 142,
    likeCount: 11,
    commentCount: 18,
    href: '#',
  },
  {
    id: 'no-6',
    category: 'Features',
    title: 'New: /notifications page',
    excerpt: 'Updates now have a full history page. The bell still opens a summary; "View all recent updates →" lands here.',
    authorName: 'Protocol Labs',
    authorAvatar: 'https://i.pravatar.cc/64?img=15',
    authorRole: 'Network',
    timeAgo: '4d ago',
    bucket: 'This week',
    href: '#',
  },
  {
    id: 'no-7',
    category: 'Forum',
    title: 'Sara Lin liked your post on retrieval latency',
    excerpt: 'A short thread on what we learned reducing retrieval latency by 45% across a distributed archive node cluster.',
    authorName: 'Sara Lin',
    authorAvatar: 'https://i.pravatar.cc/64?img=29',
    authorRole: 'Engineer',
    timeAgo: '1 week ago',
    bucket: 'Earlier',
    viewCount: 312,
    likeCount: 21,
    commentCount: 6,
    href: '#',
  },
  {
    id: 'no-8',
    category: 'System',
    title: 'Demo Day applications open',
    excerpt: 'PL Genesis Demo Day applications are open through April 30. Apply via the Demo Day page.',
    authorName: 'LabOS',
    authorRole: 'System',
    timeAgo: '2 weeks ago',
    bucket: 'Earlier',
    href: '#',
  },
];
