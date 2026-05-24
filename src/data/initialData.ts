import { Restaurant, Review, Gathering } from '../types';

export const INITIAL_RESTAURANTS: Restaurant[] = [
  {
    id: 'rest-1',
    name: '老陈头炭烤脑花与秘制烤串',
    category: '神级路边摊',
    x: 28,
    y: 38,
    descr: '隐藏在立交桥下的绝版神摊，陈叔一边烤脑花一边讲散打段子。秘制干碟辣到冒烟，绝对是重度辣瘾患者天国！',
    address: '下沙桥南侧地下便道拐弯处 (路灯下方第三个红色棚子)',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3', // Asian street food style
    averageCost: 45,
    tags: ['巨辣预警', '陈叔单口相声', '落座即成搭子', '深夜不打烊'],
    status: 'visited',
    heatIndex: 98,
    scores: {
      smokiness: 9.8,
      companionFriendly: 9.5,
      walletSurvival: 8.8,
      chatterBox: 9.7,
      socialAnxietySafe: 2.1, // Social anxiety warning!
    },
    reviews: [
      {
        id: 'rev-1-1',
        userName: '野生香菜挖掘姬',
        userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop',
        content: '老陈的脑花绝了！绵密如豆腐，裹满红油，花生碎极香。陈叔看我一个人吃，硬塞给我两串红糖糍粑，还笑我今天穿得像红薯，哈哈笑死！旁边拼桌的一对粤语情侣也被辣哭了。',
        date: '2026-05-23',
        likes: 42,
        isFriend: true,
        scores: { smokiness: 10, companionFriendly: 9, walletSurvival: 9, chatterBox: 10, socialAnxietySafe: 1 },
        selectedTags: ['陈叔单口相声', '落座即成搭子', '巨辣预警'],
      },
      {
        id: 'rev-1-2',
        userName: '孤独游侠阿星',
        userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop',
        content: '大排档烟火气拉满，烤串是用大钢签串的。社恐慎入，陈叔一分钟能拉你唠五句。但是这里的烤五花肉脆而不腻，油渣焦香。跟旁边的哥们一起喝了瓶冰峰，瞬间熟了。',
        date: '2026-05-24',
        likes: 18,
        isFriend: false,
        scores: { smokiness: 9, companionFriendly: 10, walletSurvival: 8, chatterBox: 9, socialAnxietySafe: 3 },
        selectedTags: ['深夜不打烊', '落座即成搭子'],
      }
    ],
    gatherings: [
      {
        id: 'gath-1',
        restaurantId: 'rest-1',
        restaurantName: '老陈头炭烤脑花与秘制烤串',
        hostName: '香辣锅底不加糖 (资深主理人)',
        hostAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop',
        hostType: 'user',
        title: '周五立交桥下「脑花重度抗辣」同盟局',
        description: '誓要征服陈叔家的“变态冒火辣脑花”！纯辣局，严禁微辣逃兵。提前群付25元啤酒及炭火包厢费，现场多退少补，辣哭之后我们去蹦迪！',
        time: '今晚 21:00 开始',
        maxPeople: 8,
        currentPeople: 5,
        prePayAmount: 25,
        status: 'gathering',
        enrolledUsers: [
          { name: '香辣锅底不加糖', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop', paid: true },
          { name: '野生香菜挖掘姬', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop', paid: true },
          { name: '代码写完去吃肉', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop', paid: true },
          { name: '甜妹也吃大蒜', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop', paid: true },
          { name: '无辣欢愉', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop', paid: true },
        ]
      }
    ]
  },
  {
    id: 'rest-2',
    name: '江湖夜雨炭火烤肉大排档',
    category: '烧烤大排档',
    x: 65,
    y: 25,
    descr: '挂着巨型复古霓虹灯，头顶是飘扬的帆布。主打泥炉烤五花、蒜砂砂烤生蚝。酒水按箱拿，桌上配有微信抽签摇号器，专治单身孤独！',
    address: '霓虹街区北侧 12 号工业风楼顶露台',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    averageCost: 88,
    tags: ['霓虹露台', '抽签破冰神器', '精酿扎啤畅饮', '生蚝买一送一'],
    status: 'want_to_go',
    heatIndex: 125,
    scores: {
      smokiness: 8.5,
      companionFriendly: 9.8,
      walletSurvival: 7.2,
      chatterBox: 7.0,
      socialAnxietySafe: 4.5
    },
    reviews: [
      {
        id: 'rev-2-1',
        userName: '猫咪不能吃洋葱',
        userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop',
        content: '露台风很大，霓虹灯拍照巨好看！老板提供的桌上抽签盒超级棒，我们和隔壁桌陌生搭子拼局，玩真心话大冒险，直接认识了一圈有趣的年轻朋友。烤肉火候一流！',
        date: '2026-05-22',
        likes: 35,
        isFriend: true,
        scores: { smokiness: 8, companionFriendly: 10, walletSurvival: 7, chatterBox: 8, socialAnxietySafe: 5 },
        selectedTags: ['抽签破冰神器', '霓虹露台'],
      }
    ],
    gatherings: [
      {
        id: 'gath-2',
        restaurantId: 'rest-2',
        restaurantName: '江湖夜雨炭火烤肉大排档',
        hostName: '夜雨大排档官方 (主理商家)',
        hostAvatar: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=120&auto=format&fit=crop',
        hostType: 'merchant',
        title: '【官方局】泥炉烟火之夜：精酿盲盒盲品交友',
        description: '大排档官方重磅企划，泥炉烤肉不限量，且提供6款隐藏精酿啤酒进行盲品评分。当场将拉起“夜雨江湖”搭子群。预付押金50元，包餐饮及全部扎啤！',
        time: '周六 19:30 开始',
        maxPeople: 15,
        currentPeople: 12,
        prePayAmount: 50,
        status: 'gathering',
        enrolledUsers: [
          { name: '王掌柜', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop', paid: true },
          { name: '小雨淅淅', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop', paid: true },
          { name: '猫咪不能吃洋葱', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop', paid: true },
          { name: '暴躁程序猿', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop', paid: true },
          { name: 'Lisa酱', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop', paid: true },
          { name: '阿飞历险记', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop', paid: true },
          { name: '泡泡茶壶', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop', paid: true },
          { name: '微醺少女', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop', paid: true },
          { name: '孤独的美食者', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop', paid: true },
          { name: '探店狂人', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop', paid: true },
          { name: '酷酷的萨斯', avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=100&auto=format&fit=crop', paid: true },
          { name: '碳水炸弹狂', avatar: 'https://images.unsplash.com/photo-1489980508314-941910ded1f4?w=100&auto=format&fit=crop', paid: true },
        ]
      }
    ]
  },
  {
    id: 'rest-3',
    name: '重口味爆辣小炒肉与干锅牛蛙',
    category: '超辣湘川菜',
    x: 48,
    y: 72,
    descr: '厨房里常年传来震耳欲聋的爆炒声，辣椒素浓郁到哪怕只是走过都要打喷嚏！铁锅小炒肉肥而不腻，干锅火辣牛蛙肉质紧实，配有无限量降温冰凉大杯红豆稀饭。',
    address: '八一路市井深巷美食长廊 8-3号',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    averageCost: 55,
    tags: ['爆辣汗水飞溅', '无限红豆冰粥', '烟火锅气拉满', '辣子脑袋集结'],
    status: 'none',
    heatIndex: 78,
    scores: {
      smokiness: 9.6,
      companionFriendly: 8.0,
      walletSurvival: 8.5,
      chatterBox: 5.2,
      socialAnxietySafe: 5.5
    },
    reviews: [
      {
        id: 'rev-3-1',
        userName: '干饭人一号',
        userAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop',
        content: '这就是传说中的锅气！老板颠勺火光冲天，太解压了。小炒肉辣得人天灵盖喷烟，但好吃得停不下来。幸好店里红豆冰稀饭是自助且免费的，我一口小炒肉一口稀饭，干了三碗饭！',
        date: '2026-05-20',
        likes: 12,
        isFriend: false,
        scores: { smokiness: 10, companionFriendly: 7, walletSurvival: 9, chatterBox: 4, socialAnxietySafe: 6 },
        selectedTags: ['爆辣汗水飞溅', '无限红豆冰粥', '烟火锅气拉满'],
      }
    ],
    gatherings: [
      {
        id: 'gath-3',
        restaurantId: 'rest-3',
        restaurantName: '重口味爆辣小炒肉与干锅牛蛙',
        hostName: '湘辣小分队队长',
        hostAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop',
        hostType: 'user',
        title: '「辣度五颗星」汗水蒸发挑战赛！',
        description: '找四个能吃辣、性格豪爽的辣子脑袋，咱们去征服爆炒猪肝和变态辣牛蛙！提前交20元饭钱押金（防止空降逃单），餐后人均估计50块，绝不扯皮！',
        time: '明天 18:00 开始',
        maxPeople: 5,
        currentPeople: 2,
        prePayAmount: 20,
        status: 'gathering',
        enrolledUsers: [
          { name: '湘辣小分队队长', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop', paid: true },
          { name: '酷炫的小辣椒', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop', paid: true },
        ]
      }
    ]
  },
  {
    id: 'rest-4',
    name: '猫耳胡同深夜黑胶居酒屋',
    category: '深夜居酒屋',
    x: 80,
    y: 60,
    descr: '一扇破旧的木质推拉门，推开则是温暖的黑胶音乐。有超棒的厚蛋烧、寿喜锅与自调梅子酒。店里有一个硬性规则：“拼桌时严禁看手机，可随机找搭子交谈3道美食故事”。',
    address: '下九路清幽深巷猫耳胡同口 (往里走50米挂有暖黄灯笼)',
    image: 'https://images.unsplash.com/photo-1508424757105-b6d5ad9329d0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    averageCost: 110,
    tags: ['黑胶老唱片', '拒绝手机专心聊天', '特色青蒜梅酒', '一人拼桌奇遇'],
    status: 'visited',
    heatIndex: 89,
    scores: {
      smokiness: 4.2,
      companionFriendly: 9.9,
      walletSurvival: 5.5,
      chatterBox: 8.5,
      socialAnxietySafe: 3.5 // Hard rule for talking!
    },
    reviews: [
      {
        id: 'rev-4-1',
        userName: '猫奴治愈者',
        userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop',
        content: '“禁止看手机”的规则一开始让我紧张得手心冒汗！但坐在吧台上和旁边的程序员聊了半个多小时的“哪里的拉面汤头最浓”，居然奇迹般地治愈了我的社交恐惧。梅子酒非常惊艳。',
        date: '2026-05-21',
        likes: 29,
        isFriend: true,
        scores: { smokiness: 3, companionFriendly: 10, walletSurvival: 5, chatterBox: 8, socialAnxietySafe: 2 },
        selectedTags: ['拒绝手机专心聊天', '一人拼桌奇遇'],
      }
    ],
    gatherings: []
  },
  {
    id: 'rest-5',
    name: '竹林深深·零社交一人食茶泡饭',
    category: '一人食静谧角',
    x: 18,
    y: 75,
    descr: '全自助隔板设计，从订餐到把茶泡饭端上来，你完全不会见到任何人、也不会跟任何人说话。帘幕升降送餐，提供绝对的社恐安全区。极简的和风茶泡饭，暖胃暖心。',
    address: '创意文化产业园竹林长廊103商铺',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    averageCost: 38,
    tags: ['绝对社交真空', '面朝竹林吃泡饭', '扫码点单帘升降', '暖胃乌龙茶底'],
    status: 'none',
    heatIndex: 64,
    scores: {
      smokiness: 1.5,
      companionFriendly: 1.2, // Terrible for talking!
      walletSurvival: 9.0,
      chatterBox: 0.5, // Dead quiet
      socialAnxietySafe: 10.0 // Maximum safety!
    },
    reviews: [
      {
        id: 'rev-5-1',
        userName: '只想安安静静星人',
        userAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop',
        content: '狂喜！从进店到吃完离开，我一句“谢谢”或“你好”都不需要说。按格子坐，帘幕静静拉起，露出一大碗飘着海苔和三文鱼的清香茶泡饭。吃完空碗推回去，竹帘拉下。一个人吃饭的安全感。',
        date: '2026-05-18',
        likes: 56,
        isFriend: true,
        scores: { smokiness: 1, companionFriendly: 1, walletSurvival: 9, chatterBox: 0, socialAnxietySafe: 10 },
        selectedTags: ['绝对社交真空', '扫码点单帘升降'],
      }
    ],
    gatherings: []
  },
  {
    id: 'rest-6',
    name: '芒椰小丸子暴打香柠檬·社交茶社',
    category: '新式茶饮甜点',
    x: 52,
    y: 18,
    descr: '摆满毛茸茸大毛玩偶与高对比度拼图，年轻人拍照首选的下午茶胜地。这里的特技手打冰柠檬茶，手锤柠檬的肌肉小哥极度卖力。配有开放式手作DIY奶油蛋糕桌。',
    address: '大悦悦商场L4露天星光花园旁',
    image: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    averageCost: 28,
    tags: ['手砸肌肉小哥', '玩偶熊拼大桌', '少女奶油DIY', '不甜不要钱'],
    status: 'visited',
    heatIndex: 110,
    scores: {
      smokiness: 3.5,
      companionFriendly: 9.2,
      walletSurvival: 9.2,
      chatterBox: 8.0,
      socialAnxietySafe: 5.0
    },
    reviews: [
      {
        id: 'rev-6-1',
        userName: '芋圆仙草不吐籽',
        userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop',
        content: '捶打柠檬的小哥太拼了，整条街都能听见那震耳欲聋的“砰砰”声。杨枝甘露拌小丸子极度浓稠，甜度拉满，拍照太出片了，五彩斑斓的糖果调性跟好姐妹拼图拼了一下午！',
        date: '2026-05-24',
        likes: 15,
        isFriend: false,
        scores: { smokiness: 3, companionFriendly: 9, walletSurvival: 9, chatterBox: 8, socialAnxietySafe: 5 },
        selectedTags: ['手砸肌肉小哥', '玩偶熊拼大桌'],
      }
    ],
    gatherings: [
      {
        id: 'gath-4',
        restaurantId: 'rest-6',
        restaurantName: '芒椰小丸子暴打香柠檬·社交茶社',
        hostName: '奶油蛋糕DIY达人',
        hostAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop',
        hostType: 'user',
        title: '治愈系下午茶：手作黑巧树莓蛋糕搭子',
        description: '想组织一个小巧可爱的烘焙蛋糕下午茶。找4个姐妹或者喜欢吃甜品的小哥哥，一起来这家制作超好玩的DIY奶油切装。提前付15块当基础工具定金哦！',
        time: '本周日 15:00 开始',
        maxPeople: 6,
        currentPeople: 3,
        prePayAmount: 15,
        status: 'gathering',
        enrolledUsers: [
          { name: '奶油蛋糕DIY达人', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop', paid: true },
          { name: '甜味奶泡', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop', paid: true },
          { name: '草莓糯米糍', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop', paid: true },
        ]
      }
    ]
  }
];

export const INITIAL_ACTIVITY_LOGS = [
  {
    id: 'log-1',
    type: 'payment' as const,
    userName: '野生香菜挖掘姬',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop',
    time: '2分钟前',
    detail: '已通过微信支付，报名了“脑花重度抗辣”同盟局',
    restaurantName: '老陈头炭烤脑花与秘制烤串'
  },
  {
    id: 'log-2',
    type: 'review' as const,
    userName: '只想安安静静星人',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop',
    time: '25分钟前',
    detail: '分享了奇葩评价，怒推“社恐免扰度10”的竹林吃茶泡饭',
    restaurantName: '竹林深深·零社交一人食茶泡饭'
  },
  {
    id: 'log-3',
    type: 'create_gathering' as const,
    userName: '湘辣小分队队长',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop',
    time: '1小时前',
    detail: '作为主理人，发布了新奇的饭局“汗水蒸发挑战赛”，提前收20元AA款',
    restaurantName: '重口味爆辣小炒肉与干锅牛蛙'
  },
  {
    id: 'log-4',
    type: 'visit' as const,
    userName: '猫咪不能吃洋葱',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop',
    time: '2小时前',
    detail: '标注了已吃饱拔草！在江湖夜雨烤肉大排档发现抽签神器',
    restaurantName: '江湖夜雨炭火烤肉大排档'
  }
];
