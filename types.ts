
export interface NewsItem {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  content?: string;
  imageUrl: string;
  author?: string;
  views?: string;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  type: 'PENTING' | 'INFO' | 'UNDANGAN';
  date: string;
  time?: string;
  location?: string;
  participants?: string;
  excerpt: string;
  content?: string;
}

export interface NavItem {
  label: string;
  href: string;
}
