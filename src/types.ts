export type AssetType = 'STOCKS' | 'CRYPTO' | 'FOREX' | 'INDICES' | 'FUTURES';

export type TabId = 'watchlist' | 'chart' | 'markets' | 'news' | 'menu';

export interface Asset {
  symbol: string;
  name: string;
  price: number;
  change: number; // e.g., 1.20 for +1.20%
  type: AssetType;
  history: number[]; // 24 values representing historical hourly values
  logo?: string;
  volume: string;
  high: number;
  low: number;
  open: number;
  description: string;
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  time: string;
  imageUrl: string;
  content: string;
  url?: string;
}
