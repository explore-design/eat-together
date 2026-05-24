export interface QuirkyScores {
  smokiness: number; // 烟火气指数 (街头大排档 vs 高端冷淡)
  companionFriendly: number; // 搭子友好度 (社交契合度、座位设计)
  walletSurvival: number; // 钱包生存率 (人均百元以下为高)
  chatterBox: number; // 掌柜唠嗑指数 (老板热不热情)
  socialAnxietySafe: number; // 社恐免扰值 (完全自助 vs 强制社交)
}

export type RestaurantCategory = '烧烤大排档' | '超辣湘川菜' | '深夜居酒屋' | '神级路边摊' | '一人食静谧角' | '新式茶饮甜点';

export interface Review {
  id: string;
  userName: string;
  userAvatar: string;
  content: string;
  date: string;
  likes: number;
  isFriend: boolean;
  scores: QuirkyScores;
  selectedTags: string[];
}

export interface Gathering {
  id: string;
  restaurantId: string;
  restaurantName: string;
  hostName: string;
  hostAvatar: string;
  hostType: 'user' | 'merchant'; // 达人搭子 or 商家自营组局
  title: string;
  description: string;
  time: string;
  maxPeople: number;
  currentPeople: number;
  prePayAmount: number; // 提前AA预收金额
  status: 'gathering' | 'full' | 'completed';
  enrolledUsers: Array<{
    name: string;
    avatar: string;
    paid: boolean;
  }>;
}

export interface Restaurant {
  id: string;
  name: string;
  category: RestaurantCategory;
  x: number; // SVG 地图百分比横坐标 (0 - 100)
  y: number; // SVG 地图百分比纵坐标 (0 - 100)
  descr: string;
  address: string;
  image: string;
  averageCost: number;
  tags: string[];
  status: 'want_to_go' | 'visited' | 'none'; // 用户个人标注
  heatIndex: number; // 实时热度
  scores: QuirkyScores;
  reviews: Review[];
  gatherings: Gathering[];
}

export interface ActivityLog {
  id: string;
  type: 'visit' | 'review' | 'join_gathering' | 'create_gathering' | 'payment';
  userName: string;
  avatar: string;
  time: string;
  detail: string;
  restaurantName?: string;
}
