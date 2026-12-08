import {
  Compass,
  Music,
  Newspaper,
  Trophy,
  type LucideIcon,
} from 'lucide-react-native';
import type { StationGenre } from '../domain/StationCategory';

// Figma: GenreTile (node 10:123). Texto, ícono y degradado de cada género.
// Lo usan la cuadrícula de Explorar y el banner de la pantalla de género.
export const GENRES: Record<
  StationGenre,
  { label: string; icon: LucideIcon; gradient: string }
> = {
  news: {
    label: 'Noticias',
    icon: Newspaper,
    gradient: 'linear-gradient(151deg, #F25469 0%, #B8203A 71%)',
  },
  music: {
    label: 'Música',
    icon: Music,
    gradient: 'linear-gradient(151deg, #A56BFF 0%, #5B2DB3 71%)',
  },
  sports: {
    label: 'Deportes',
    icon: Trophy,
    gradient: 'linear-gradient(151deg, #3DD68C 0%, #1B8C5A 71%)',
  },
  culture: {
    label: 'Cultura',
    icon: Compass,
    gradient: 'linear-gradient(151deg, #E8A02E 0%, #B87414 71%)',
  },
};

export const GENRE_ORDER: readonly StationGenre[] = [
  'news',
  'music',
  'sports',
  'culture',
];
