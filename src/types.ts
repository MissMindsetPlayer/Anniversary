export interface TimelineItem {
  id: string;
  year: number;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  quote: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  generation: 1 | 2; // 1 = parents, 2 = children
}

export interface MemoryBookPage {
  pageNumber: number;
  title: string;
  date: string;
  note: string;
  stamp: string;
  imageUrl: string;
  angle: number;
}

export interface LoveWord {
  word: string;
  subtitle: string;
  color: string;
}
