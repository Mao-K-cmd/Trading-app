import { Asset, NewsItem } from './types';

export const INITIAL_ASSETS: Asset[] = [
  // INDICES
  {
    symbol: 'SPX',
    name: 'S&P 500',
    price: 5137.08,
    change: 0.80,
    type: 'INDICES',
    history: [5090, 5105, 5100, 5112, 5108, 5122, 5120, 5118, 5125, 5130, 5128, 5137.08],
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAouCmzbUGCN_GeiTU0anfrIwc_2wDk7m3eYNj6y9TznKfr_Tb8ne_Ep3w_apDPkyuMML7ghtkWtMtXO_V6a3ouHFls3S8yvchgKzP3pDj1_0ewARtmn-1WtWfNaiqNHKzIf_-Q_htbZBglDpZY0oXRAHVX8fYmG89bQtgBmp_q9FsOnDXnGVt0f9tWDZUbmENJl8XbjvscXcc_3yDEe32ewyI7ydsH6h904EJKS_GFsUZodiNy25N07zb1Rfc_ark2CZFLZYu-XwRg', // custom placeholder
    volume: '2.45B',
    high: 5142.10,
    low: 5085.30,
    open: 5092.40,
    description: 'The Standard & Poor\'s 500, or simply the S&P 500, is a stock market index tracking the stock performance of 500 of the largest companies listed on stock exchanges in the United States.'
  },
  {
    symbol: 'IXIC',
    name: 'Nasdaq Composite',
    price: 16274.94,
    change: 1.14,
    type: 'INDICES',
    history: [16050, 16100, 16080, 16120, 16150, 16200, 16180, 16220, 16240, 16274.94],
    volume: '1.82B',
    high: 16302.20,
    low: 16035.10,
    open: 16055.80,
    description: 'The Nasdaq Composite is a stock market index that includes almost all stocks listed on the Nasdaq stock market, heavily weighted towards technology and growth companies.'
  },
  {
    symbol: 'DJI',
    name: 'Dow Jones Industrial',
    price: 39087.38,
    change: 0.23,
    type: 'INDICES',
    history: [38950, 39010, 38990, 39020, 39040, 39010, 39050, 39087.38],
    volume: '340M',
    high: 39120.40,
    low: 38895.20,
    open: 38965.80,
    description: 'The Dow Jones Industrial Average is a stock market index of 30 prominent companies listed on stock exchanges in the United States.'
  },

  // STOCKS
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 182.52,
    change: 1.20,
    type: 'STOCKS',
    history: [180.20, 180.95, 180.50, 181.10, 181.60, 181.20, 181.90, 182.52],
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAouCmzbUGCN_GeiTU0anfrIwc_2wDk7m3eYNj6y9TznKfr_Tb8ne_Ep3w_apDPkyuMML7ghtkWtMtXO_V6a3ouHFls3S8yvchgKzP3pDj1_0ewARtmn-1WtWfNaiqNHKzIf_-Q_htbZBglDpZY0oXRAHVX8fYmG89bQtgBmp_q9FsOnDXnGVt0f9tWDZUbmENJl8XbjvscXcc_3yDEe32ewyI7ydsH6h904EJKS_GFsUZodiNy25N07zb1Rfc_ark2CZFLZYu-XwRg',
    volume: '52.4M',
    high: 183.12,
    low: 179.80,
    open: 180.15,
    description: 'Apple Inc. is an American multinational technology company headquartered in Cupertino, California, that designs, develops, and sells consumer electronics, computer software, and online services.'
  },
  {
    symbol: 'TSLA',
    name: 'Tesla, Inc.',
    price: 202.64,
    change: 2.45,
    type: 'STOCKS',
    history: [197.10, 198.50, 196.20, 199.10, 201.30, 199.90, 200.50, 202.64],
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkkCHGMvyHA-IgLBghLTIwM-qEPdvJRK4qLJzTRKlBXFSYct3DRzL1aDkR-Ny73W8jMrtXqw58qOFnVT_yOSj3hAfBAN_fyZDbDIIAfPWjd0tmga5452up_wjGAo5dz2Y2nkGm5UQIj2Pmw-VpCp5NLW7bmou7d2Cavfu_ZHjMMmoEpNxtwFElibXgQ2jxvtFoZmrPbXNlS9MuGHAiIGiLgTa8wyxpZQ12nkZTnX_ODeao6H79WmDXhwzd3IMW5_wHJRTY5YiUn_A7',
    volume: '84.1M',
    high: 204.50,
    low: 195.80,
    open: 196.50,
    description: 'Tesla, Inc. is an American multinational automotive and clean energy company headquartered in Austin, Texas, which designs, manufactures and sells electric vehicles, energy storage, and solar panels.'
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corp.',
    price: 822.79,
    change: 3.12,
    type: 'STOCKS',
    history: [795.00, 802.50, 800.20, 808.90, 812.30, 807.50, 815.00, 822.79],
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCa6blV1KLVGzCO7WH3RAGCtf48lDFnHk3OviQInPKUuF75Y-zeBxZBU3El_aOo0UW98InEH8ASrhaUdN_JzFAglQkU_-_Y9rbhaBFO4oWp0oRyPAOWkDzWxztE7e4VM-DtXBA83J4qG1zwhcOTZDg7NwJmYlz8rPSdgPqc7wk6PXT6umQ5r5PSSqM-7HqfeY-QjzIWbXnJpbrqPbLqJSqvfuoZrjnTWtfQsoPwzOlTPIWjKm_nqlhUKkb2u-7AffNsmk9vIcv4lHte',
    volume: '41.6M',
    high: 825.00,
    low: 792.10,
    open: 794.50,
    description: 'NVIDIA Corporation is an American multinational technology company incorporated in Delaware and based in Santa Clara, California. It designs graphics processing units (GPUs) and Application Programming Interfaces (APIs).'
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corp.',
    price: 415.50,
    change: 0.68,
    type: 'STOCKS',
    history: [412.10, 413.50, 412.90, 414.20, 413.80, 414.90, 415.50],
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5Ngh7pK0dLTjZUxb-cMZVGpuuWHK2hUTau1nT-TU9L3bKzoI4GU19yXtZvHMVQgCIWPKFAIVWL39A2miSwW6CAConMaPfcc63DmzPz0_ZT30bRAp400EryKjRP2yQjCmrG__UEaGJAmv0SL_7SclvPC8Q3EJKN_hzc7UX5AixTHDuV4XccESnmNLlG_Ri4WYhiMBOCW_crCYR81mvra_w4xMmxw1Rasnld7016AvgjRvFonsJ36v7BY2pHTGJr3ipKzrBmHm_gek3',
    volume: '22.8M',
    high: 416.30,
    low: 411.50,
    open: 412.00,
    description: 'Microsoft Corporation is an American multinational technology corporation producing computer software, consumer electronics, personal computers, and cloud computing services.'
  },
  {
    symbol: 'AMZN',
    name: 'Amazon.com Inc.',
    price: 175.01,
    change: 1.89,
    type: 'STOCKS',
    history: [171.50, 172.90, 172.10, 173.50, 174.10, 173.80, 175.01],
    logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGuE6tNhEsu19EwIiNgQ-LYphNw8gLb1yYmDftLC4_2PMhBwHhMCZOALoqQfwP6tE-Yht_0ghyYVH3tzcOmbJLGYc7bgrlL86cdOCJrpJzphXYoXk5CB55zZwwPsIHap0gkfMtr5m2olOvZvEflHtr3OKfTOEEVCpV3c6WHY65fOtuX8jc_rQnnJ-q8RxT_b4j0_Vw9ZSUyTFjIoTXcxFz9olM9MI__WAhIS1-Ph9BLaXFufTVmdA3ECWMAlHzunyLbiKjI4-u1mC2',
    volume: '33.5M',
    high: 176.15,
    low: 171.20,
    open: 171.80,
    description: 'Amazon.com, Inc. is an American multinational technology company focusing on e-commerce, cloud computing, online advertising, digital streaming, and artificial intelligence.'
  },
  {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    price: 148.48,
    change: -0.45,
    type: 'STOCKS',
    history: [149.50, 149.20, 149.60, 148.90, 148.50, 148.70, 148.48],
    volume: '28.1M',
    high: 150.20,
    low: 147.90,
    open: 149.40,
    description: 'Alphabet Inc. is an American multinational technology conglomerate holding company headquartered in Mountain View, California. It was created through a restructuring of Google.'
  },
  {
    symbol: 'META',
    name: 'Meta Platforms',
    price: 484.03,
    change: 1.62,
    type: 'STOCKS',
    history: [475.20, 478.40, 476.10, 480.50, 482.10, 481.30, 484.03],
    volume: '18.4M',
    high: 486.20,
    low: 474.50,
    open: 475.80,
    description: 'Meta Platforms, Inc., doing business as Meta, is an American multinational technology conglomerate based in Menlo Park, California. The company owns Facebook, Instagram, and WhatsApp.'
  },

  // CRYPTO
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    price: 64230.50,
    change: 4.15,
    type: 'CRYPTO',
    history: [61500, 62200, 61800, 62900, 63100, 62800, 63600, 64230.50],
    volume: '28.4B',
    high: 64850.00,
    low: 61200.00,
    open: 61450.00,
    description: 'Bitcoin is a decentralized digital currency, without a central bank or single administrator, that can be sent from user to user on the peer-to-peer bitcoin network.'
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    price: 3482.15,
    change: 2.81,
    type: 'CRYPTO',
    history: [3380, 3410, 3390, 3430, 3445, 3420, 3460, 3482.15],
    volume: '14.2B',
    high: 3510.00,
    low: 3350.00,
    open: 3375.00,
    description: 'Ethereum is a decentralized, open-source blockchain with smart contract functionality. Ether is the native cryptocurrency of the platform.'
  },
  {
    symbol: 'SOL',
    name: 'Solana',
    price: 142.60,
    change: 6.85,
    type: 'CRYPTO',
    history: [132.50, 135.20, 134.10, 138.90, 139.50, 137.80, 140.20, 142.60],
    volume: '3.1B',
    high: 145.20,
    low: 131.00,
    open: 132.20,
    description: 'Solana is a blockchain platform which uses a proof-of-stake mechanism to provide smart contract functionality, prioritizing high throughput.'
  },

  // FOREX
  {
    symbol: 'EURUSD',
    name: 'EUR / USD',
    price: 1.0842,
    change: 0.15,
    type: 'FOREX',
    history: [1.0825, 1.0831, 1.0828, 1.0835, 1.0839, 1.0836, 1.0842],
    volume: '85B',
    high: 1.0855,
    low: 1.0820,
    open: 1.0826,
    description: 'The currency pair EUR/USD represents the exchange rate between the Euro and the United States Dollar, which is the most heavily traded pair globally.'
  },
  {
    symbol: 'USDJPY',
    name: 'USD / JPY',
    price: 150.32,
    change: -0.38,
    type: 'FOREX',
    history: [150.90, 150.75, 150.85, 150.50, 150.42, 150.60, 150.32],
    volume: '62B',
    high: 151.10,
    low: 150.15,
    open: 150.88,
    description: 'The currency pair USD/JPY represents the exchange rate between the United States Dollar and the Japanese Yen, representing two major global trade hubs.'
  },
  {
    symbol: 'GBPUSD',
    name: 'GBP / USD',
    price: 1.2658,
    change: 0.28,
    type: 'FOREX',
    history: [1.2620, 1.2635, 1.2628, 1.2642, 1.2648, 1.2640, 1.2658],
    volume: '44B',
    high: 1.2675,
    low: 1.2612,
    open: 1.2622,
    description: 'The currency pair GBP/USD represents the exchange rate between the British Pound Sterling and the United States Dollar, often referred to as "The Cable".'
  },

  // FUTURES
  {
    symbol: 'GC1!',
    name: 'Gold Futures',
    price: 2182.50,
    change: 0.72,
    type: 'FUTURES',
    history: [2165, 2172, 2169, 2175, 2178, 2174, 2182.50],
    volume: '220K',
    high: 2188.00,
    low: 2161.50,
    open: 2166.00,
    description: 'Gold Futures contracts represent the benchmark price for gold bullion traded globally, serving as a primary safe-haven asset for investors.'
  },
  {
    symbol: 'CL1!',
    name: 'Crude Oil',
    price: 78.45,
    change: -1.24,
    type: 'FUTURES',
    history: [79.60, 79.20, 79.45, 78.90, 78.60, 78.85, 78.45],
    volume: '310K',
    high: 79.80,
    low: 78.10,
    open: 79.52,
    description: 'Light Sweet Crude Oil futures (WTI) are the world\'s most actively traded energy futures contract, representing the global benchmark for oil.'
  },

  // DUMMY LOSERS TO DEMONSTRATE TAB FUNCTIONALITY
  {
    symbol: 'PFE',
    name: 'Pfizer Inc.',
    price: 25.32,
    change: -2.41,
    type: 'STOCKS',
    history: [26.05, 25.90, 25.80, 25.60, 25.42, 25.50, 25.32],
    volume: '18.4M',
    high: 26.15,
    low: 25.10,
    open: 26.00,
    description: 'Pfizer Inc. is an American multinational pharmaceutical and biotechnology corporation headquartered in Manhattan, New York City.'
  },
  {
    symbol: 'WMT',
    name: 'Walmart Inc.',
    price: 58.74,
    change: -1.82,
    type: 'STOCKS',
    history: [59.95, 59.80, 59.50, 59.10, 58.90, 58.74],
    volume: '12.5M',
    high: 60.10,
    low: 58.50,
    open: 59.85,
    description: 'Walmart Inc. is an American multinational retail corporation that operates a chain of hypermarkets, discount department stores, and grocery stores.'
  },
  {
    symbol: 'KO',
    name: 'Coca-Cola Co.',
    price: 59.10,
    change: -1.45,
    type: 'STOCKS',
    history: [60.15, 60.00, 59.80, 59.40, 59.32, 59.10],
    volume: '9.8M',
    high: 60.20,
    low: 58.90,
    open: 60.05,
    description: 'The Coca-Cola Company is an American multinational beverage corporation incorporated in Delaware and headquartered in Atlanta, Georgia.'
  },
  {
    symbol: 'JNJ',
    name: 'Johnson & Johnson',
    price: 158.20,
    change: -0.98,
    type: 'STOCKS',
    history: [160.10, 159.80, 159.20, 158.90, 158.20],
    volume: '7.4M',
    high: 160.50,
    low: 157.80,
    open: 159.90,
    description: 'Johnson & Johnson is an American multinational corporation founded in 1886 that develops medical devices, pharmaceuticals, and consumer packaged goods.'
  },
  {
    symbol: 'PG',
    name: 'Procter & Gamble',
    price: 159.60,
    change: -0.72,
    type: 'STOCKS',
    history: [161.00, 160.80, 160.50, 160.10, 159.60],
    volume: '6.1M',
    high: 161.40,
    low: 159.20,
    open: 160.90,
    description: 'The Procter & Gamble Company is an American multinational consumer goods corporation headquartered in Cincinnati, Ohio.'
  }
];

export const INITIAL_NEWS: NewsItem[] = [
  {
    id: 'news-1',
    title: 'Tech Stocks Rally on Better-Than-Expected Inflation Data',
    source: 'REUTERS',
    time: '2H AGO',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXMXiHait_WI4go1L9lHxBZWCVttL50cpeVygr0ajBnaYcr51rAsAkcqOBiHRt0mWLfG7AUSf7qAZtVvO96xMQBEY76Ua2JHqeqBgHn-6EaRqoXMeIu6nC-ZwzaQtBSKC-KWraPcHN-SjfoprRHAWQ5Luqu3tiportWP3T6seKmoRTA7_qxqm37v7IAAd_1HVjKu2Yj3BJHlQayDaHLnnTRTfObExG5DQBTHrfc2gaESKtMsBLooT_kBG93t0cYS6_5j3MwfJz6d0H',
    content: 'Major stock indices rallied today as fresh consumer price index data came in cooler than analysts forecast, raising hopes that the Federal Reserve will consider reducing interest rates. Technology giants including Nvidia, Apple, and Microsoft led the charge, boosting the Nasdaq and S&P 500. Analysts note that inflation has shown sticky behavior over the past quarters, but today\'s print represents a potential turning point.'
  },
  {
    id: 'news-2',
    title: 'Federal Reserve Signals Potential Rate Cuts by Year End',
    source: 'BLOOMBERG',
    time: '5H AGO',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOt2Kb0o1rIBLNAp5ArfUBxQ5omuCfGOX8onv0CzSR3HOZ21A9t-HaxQgTMk4T5Lwyh5atRONJem9x1Id9l1Ci2bmmjmoTmbBx_Ab6ESn6VYyfQr1a5iLvskN69xYQ2QxqpIQaO8Enno5HKQhSM31AkT2PzcS1FMbxUxmU51tXAlCqJ9Of-9nBIkdkscyaq9qJoGvIewLagi4yvJNqmcwpDYQgCt0oLIACmVtehfQdw7arC9ndZce5uyyrTJueGTuipdp7TeN3S1J4',
    content: 'In its latest policy meeting summary, the central bank indicated that while inflation remains above target, the economic indicators suggest policy easing is appropriate later this year. Chair Jerome Powell highlighted that progress is being made but caution remains paramount. Fed officials are looking for sustained evidence of declining prices before initiating the rate-cut cycle.'
  },
  {
    id: 'news-3',
    title: 'Oil Prices Stabilize After Global Supply Disruption Fears Ease',
    source: 'WSJ',
    time: '8H AGO',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAY5gWvjvjDyKVbP8YHVC19SBqPAqVxGTRarWywtDPC6eMwjSPnekSCf9_ExdVE5LPQbWImq0qoZhkh8ElShI95yIW2lxfpSKxvfImjEcXBVuLSlCDfTeezrQFM8HGovzQf5Q5sCZm___gkrVsK79M6mWwmhmToR-u9JWP9Ut7_R3hlVi1lfb-8yGA9peu1uJoZR4Qrp8LU7c9H8cPEbuR995gtCTsVMamEMCdSg4Jp9PxQJHUQGddtf8vmCvcu8TSODPnRnnsV5XnG',
    content: 'Crude futures trading stabilized near three-week lows as supply concerns eased in the Middle East. Increased domestic production in non-OPEC nations has offset voluntary cutbacks, providing temporary relief to energy markets. Market participants continue to watch geopolitical triggers closely, though current production levels are robust enough to cushion short-term shocks.'
  }
];
