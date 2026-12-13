import { getWorksFromConfig } from '@/config/works';

export interface LocalizedWorkItem {
  id: string;
  title: string;
  category: string;
  mediaType: 'image' | 'video';
  aspect: 'portrait' | 'landscape' | 'square';
  aspectRatio: string;
  src: string;
  poster?: string;
  objectPosition?: string;
  filmStock: string;
  location: string;
  descriptor: string;
  isFeatured: boolean;
  sortOrder: number;
}

export async function getFeaturedWorks(
  locale: string = 'en'
): Promise<LocalizedWorkItem[]> {
  const allItems = getWorksFromConfig(locale);
  return allItems.filter((item) => item.isFeatured);
}

export async function getAllWorks(
  locale: string = 'en',
  category?: string
): Promise<LocalizedWorkItem[]> {
  const allItems = getWorksFromConfig(locale);
  if (!category || category === 'all') {
    return allItems;
  }
  return allItems.filter((item) => item.category === category);
}
