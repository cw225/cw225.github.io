export interface Experience {
  date: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  image: string;
}

export interface PortfolioItem {
  title: string;
  description: string;
  thumbnail: string;
  type: 'project' | 'social' | 'video' | 'platform';
  url: string;
  year: string;
  platform?: 'bilibili' | 'douyin';
}

export interface SocialLink {
  name: string;
  icon: string;
  url: string;
}

export interface PersonalInfo {
  name: string;
  avatar: string;
  title: string;
  bio: string;
  email: string;
}

export interface Skill {
  name: string;
  category: string;
  level: number;
}