import { ReactNode } from 'react';

export interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
}

export interface SectionProps {
  id?: string;
  className?: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
}

export interface Service {
  title: string;
  description: string;
  icon: ReactNode;
  colSpan: number;
}
