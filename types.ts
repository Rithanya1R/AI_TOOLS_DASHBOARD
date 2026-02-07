export interface AITool {
  id: string;
  name: string;
  description: string;
  category: Category;
  website: string;
  icon?: string;
  tags?: string[];
  featured?: boolean;
  dateAdded?: string;
}

export type Category = 'Text' | 'Image' | 'Audio' | 'Video' | 'Code' | 'Productivity' | 'Other';

export interface User {
  email: string;
  displayName?: string;
}