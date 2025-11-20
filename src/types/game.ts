export interface Game {
  id: string;
  title: string;
  image: string;
  rating: number;
  category: 'new' | 'arcade' | 'action' | 'adventure' | 'puzzle';
  gameUrl?: string;
  isFavorite?: boolean;
}

export interface GameCategory {
  id: string;
  name: string;
  icon?: string;
  games: Game[];
}

