import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Restaurant, Gathering, Review, ActivityLog, RestaurantCategory } from './types';
import { INITIAL_RESTAURANTS, INITIAL_ACTIVITY_LOGS } from './data/initialData';
import GourmetMap from './components/GourmetMap';
import RestaurantDetail from './components/RestaurantDetail';
import CommunityWall from './components/CommunityWall';
import WeChatMockup from './components/WeChatMockup';
import { Sparkles, Utensils, Zap, HelpCircle, MapPin, Map, Compass, BookOpen, AlertCircle, Plus, Check } from 'lucide-react';

export default function App() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>(INITIAL_RESTAURANTS);
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(INITIAL_RESTAURANTS[0]);
  const [logs, setLogs] = useState<ActivityLog[]>(INITIAL_ACTIVITY_LOGS);
  
  // WeChat Simulator state
  const [selectedGathering, setSelectedGathering] = useState<Gathering | null>(null);

  // Filter state
  const [selectedCategory, setSelectedCategory] = useState<RestaurantCategory | '全部'>('全部');

  // Map hovering focus state
  const [hoveredRestaurantId, setHoveredRestaurantId] = useState<string | null>(null);

  // New spot creation state
  const [createCoords, setCreateCoords] = useState<{ x: number; y: number } | null>(null);
  const [newSpotName, setNewSpotName] = useState('');
  const [newSpotCategory, setNewSpotCategory] = useState<RestaurantCategory>('神级路边摊');
  const [newSpotDescr, setNewSpotDescr] = useState('');
  const [newSpotCost, setNewSpotCost] = useState(40);
  const [newSpotAddress, setNewSpotAddress] = useState('');

  // 1. Mark status handler
  const handleToggleStatus = (id: string, status: 'want_to_go' | 'visited' | 'none') => {
    setRestaurants(prev => prev.map(rest => {
      if (rest.id !== id) return rest;
      const updatedStatus = rest.status === status ? 'none' : status;
      
      // Post log
      if (updatedStatus !== 'none') {
        const text = updatedStatus === 'visited' 
          ? `亲自标注了已吃饱拔草！打卡了该店。` 
          : `种草保存了该饭铺，已加入个人「想去清单」。`;
        
        addNewActivityLog({
          type: 'visit',
          userName: '我 (神秘吃货)',
          avatar: `https://api.dicebear.com/7.x/pixel-art/svg?seed=me`,
          detail: text,
          restaurantName: rest.name
        });
      }

      return { 
        ...rest, 
        status: updatedStatus,
        heatIndex: updatedStatus !== 'none' ? rest.heatIndex + 10 : rest.heatIndex - 5
      };
    }));

    // Update selected ref
    setTimeout(() => {
      setSelectedRestaurant(prev => {
        if (!prev || prev.id !== id) return prev;
        const fresh = restaurants.find(r => r.id === id);
        if (!fresh) return prev;
        const updatedStatus = fresh.status === status ? 'none' : status;
        return {
          ...prev,
          status: updatedStatus,
          heatIndex: updatedStatus !== 'none' ? prev.heatIndex + 10 : prev.heatIndex - 5
        };
      });
    }, 10);
  };

  // Helper log utility
  const addNewActivityLog = (og: Omit<ActivityLog, 'id' | 'time'>) => {
    const freshLog: ActivityLog = {
      ...og,
      id: `log-generated-${Date.now()}-${Math.random()}`,
      time: '刚刚'
    };
    setLogs(prev => [freshLog, ...prev]);
  };

  // 2. Open / checkout WeChat Mini Program QR Signup handler
  const handleOpenWeChat = (gathering: Gathering) => {
    setSelectedGathering(gathering);
  };

  // 3. Simulated payment success callback
  const handlePaymentSuccess = (userName: string, userAvatar: string) => {
    if (!selectedGathering) return;

    // Mutate state: append user to enrolled list on that gathering
    setRestaurants(prev => prev.map(rest => {
      return {
        ...rest,
        gatherings: rest.gatherings.map(g => {
          if (g.id !== selectedGathering.id) return g;
          return {
            ...g,
            currentPeople: g.currentPeople + 1,
            enrolledUsers: [...g.enrolledUsers, { name: userName, avatar: userAvatar, paid: true }]
          };
        })
      };
    }));

    // Post live log ticker
    addNewActivityLog({
      type: 'payment',
      userName: userName,
      avatar: userAvatar,
      detail: `已通过微信小程序支付 ¥${selectedGathering.prePayAmount}，成功拼进「${selectedGathering.title}」食光局！`,
      restaurantName: selectedGathering.restaurantName
    });

    // Sync selected restaurant view
    setTimeout(() => {
      setSelectedRestaurant(prev => {
        if (!prev) return null;
        const fresh = restaurants.find(r => r.id === prev.id);
        if (!fresh) return prev;
        return {
          ...prev,
          gatherings: prev.gatherings.map(g => {
            if (g.id !== selectedGathering.id) return g;
            return {
              ...g,
              currentPeople: g.currentPeople + 1,
              enrolledUsers: [...g.enrolledUsers, { name: userName, avatar: userAvatar, paid: true }]
            };
          })
        };
      });
    }, 10);
  };

  // 4. Submit custom reviews handler
  const handleReviewSubmit = (id: string, reviewData: Omit<Review, 'id' | 'date' | 'likes'>) => {
    const newRev: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: '2026-05-24',
      likes: 0
    };

    setRestaurants(prev => prev.map(rest => {
      if (rest.id !== id) return rest;
      
      // Compute new averages based on review
      const currentRevCount = rest.reviews.length;
      const updatedScores = {
        smokiness: Number(((rest.scores.smokiness * currentRevCount + reviewData.scores.smokiness) / (currentRevCount + 1)).toFixed(1)),
        companionFriendly: Number(((rest.scores.companionFriendly * currentRevCount + reviewData.scores.companionFriendly) / (currentRevCount + 1)).toFixed(1)),
        walletSurvival: Number(((rest.scores.walletSurvival * currentRevCount + reviewData.scores.walletSurvival) / (currentRevCount + 1)).toFixed(1)),
        chatterBox: Number(((rest.scores.chatterBox * currentRevCount + reviewData.scores.chatterBox) / (currentRevCount + 1)).toFixed(1)),
        socialAnxietySafe: Number(((rest.scores.socialAnxietySafe * currentRevCount + reviewData.scores.socialAnxietySafe) / (currentRevCount + 1)).toFixed(1)),
      };

      // Increase heat index dramatically for comment engagement
      const updatedHeat = rest.heatIndex + 15;

      return {
        ...rest,
        scores: updatedScores,
        heatIndex: updatedHeat,
        reviews: [newRev, ...rest.reviews]
      };
    }));

    // Post log
    addNewActivityLog({
      type: 'review',
      userName: reviewData.userName,
      avatar: reviewData.userAvatar,
      detail: `投稿了针对该饭店的特制评分。烟火气打分 [${reviewData.scores.smokiness}分]，“${reviewData.content.substring(0, 20)}...”`,
      restaurantName: restaurants.find(r => r.id === id)?.name
    });

    // Update active displayed sidebar details
    setTimeout(() => {
      setSelectedRestaurant(prev => {
        if (!prev || prev.id !== id) return prev;
        const fresh = restaurants.find(r => r.id === id);
        if (!fresh) return prev;
        const currentRevCount = prev.reviews.length;
        const updatedScores = {
          smokiness: Number(((prev.scores.smokiness * currentRevCount + reviewData.scores.smokiness) / (currentRevCount + 1)).toFixed(1)),
          companionFriendly: Number(((prev.scores.companionFriendly * currentRevCount + reviewData.scores.companionFriendly) / (currentRevCount + 1)).toFixed(1)),
          walletSurvival: Number(((prev.scores.walletSurvival * currentRevCount + reviewData.scores.walletSurvival) / (currentRevCount + 1)).toFixed(1)),
          chatterBox: Number(((prev.scores.chatterBox * currentRevCount + reviewData.scores.chatterBox) / (currentRevCount + 1)).toFixed(1)),
          socialAnxietySafe: Number(((prev.scores.socialAnxietySafe * currentRevCount + reviewData.scores.socialAnxietySafe) / (currentRevCount + 1)).toFixed(1)),
        };
        return {
          ...prev,
          scores: updatedScores,
          heatIndex: prev.heatIndex + 15,
          reviews: [newRev, ...prev.reviews]
        };
      });
    }, 10);
  };

  // 5. Host/Create gathering meeting table
  const handleCreateGatheringSubmit = (id: string, gData: Omit<Gathering, 'id' | 'restaurantId' | 'restaurantName' | 'status' | 'enrolledUsers' | 'currentPeople'>) => {
    const targetRestObj = restaurants.find(r => r.id === id);
    if (!targetRestObj) return;

    const newGathering: Gathering = {
      ...gData,
      id: `gath-${Date.now()}`,
      restaurantId: id,
      restaurantName: targetRestObj.name,
      currentPeople: 1,
      status: 'gathering',
      enrolledUsers: [
        { name: gData.hostName, avatar: gData.hostAvatar, paid: true }
      ]
    };

    setRestaurants(prev => prev.map(rest => {
      if (rest.id !== id) return rest;
      return {
        ...rest,
        heatIndex: rest.heatIndex + 25, // Getting a huge heat boost!
        gatherings: [newGathering, ...rest.gatherings]
      };
    }));

    // Post log
    addNewActivityLog({
      type: 'create_gathering',
      userName: gData.hostName,
      avatar: gData.hostAvatar,
      detail: `作为主理人发起了新的饭局「${gData.title}」，招募最大人头 [${gData.maxPeople}位]`,
      restaurantName: targetRestObj.name
    });

    // Sync active select
    setTimeout(() => {
      setSelectedRestaurant(prev => {
        if (!prev || prev.id !== id) return prev;
        return {
          ...prev,
          heatIndex: prev.heatIndex + 25,
          gatherings: [newGathering, ...prev.gatherings]
        };
      });
    }, 10);
  };

  // 6. Map pin to discover/create a brand-new custom restaurant
  const handleMapClickToCreate = (x: number, y: number) => {
    setCreateCoords({ x, y });
    setNewSpotAddress(`大都会市井街区 坐标 (${x.toFixed(0)}, ${y.toFixed(0)})`);
  };

  const handleCreateSpotConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!createCoords || !newSpotName.trim() || !newSpotDescr.trim()) return;

    // Pick a default beautiful food unsplash image based on selected type
    let chosenImg = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&auto=format&fit=crop';
    if (newSpotCategory === '烧烤大排档') chosenImg = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&auto=format&fit=crop';
    if (newSpotCategory === '深夜居酒屋') chosenImg = 'https://images.unsplash.com/photo-1508424757105-b6d5ad9329d0?w=600&auto=format&fit=crop';
    if (newSpotCategory === '一人食静谧角') chosenImg = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop';
    if (newSpotCategory === '新式茶饮甜点') chosenImg = 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=600&auto=format&fit=crop';

    // Form random quirky baseline indices
    const startingScores = {
      smokiness: Math.floor(Math.random() * 5) + 4,
      companionFriendly: Math.floor(Math.random() * 6) + 4,
      walletSurvival: Math.floor(Math.random() * 4) + 6,
      chatterBox: Math.floor(Math.random() * 8) + 2,
      socialAnxietySafe: Math.floor(Math.random() * 8) + 2
    };

    const newSpot: Restaurant = {
      id: `rest-custom-${Date.now()}`,
      name: newSpotName,
      category: newSpotCategory,
      x: createCoords.x,
      y: createCoords.y,
      descr: newSpotDescr,
      address: newSpotAddress,
      image: chosenImg,
      averageCost: Number(newSpotCost),
      tags: ['民间秘巢', '野生新锐', '吃货必达'],
      status: 'visited', // Set as successfully audited by user automatically
      heatIndex: 50,
      scores: startingScores,
      reviews: [
        {
          id: `rev-gen-${Date.now()}`,
          userName: '特约首发干饭官 (你)',
          userAvatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=explorer',
          content: `发现了这个不可思议的新摊位！“${newSpotDescr}”，赶紧标注已拔草推荐给大家。`,
          date: '2026-05-24',
          likes: 5,
          isFriend: true,
          scores: startingScores,
          selectedTags: ['民间秘巢', '探店审计完毕']
        }
      ],
      gatherings: []
    };

    setRestaurants(prev => [...prev, newSpot]);
    setSelectedRestaurant(newSpot);

    // Add activity log
    addNewActivityLog({
      type: 'create_gathering',
      userName: '我 (美食侦探)',
      avatar: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=explorer',
      detail: `点击地图空白星宿，成功发掘独家秘店「${newSpotName}」，并标注已拔草探店！`,
      restaurantName: newSpotName
    });

    // Reset modals
    setNewSpotName('');
    setNewSpotDescr('');
    setCreateCoords(null);
  };

  // Compute filtered spots output
  const filteredRestaurants = restaurants.filter(r => {
    if (selectedCategory === '全部') return true;
    return r.category === selectedCategory;
  });

  const categories: Array<RestaurantCategory | '全部'> = [
    '全部', '神级路边摊', '烧烤大排档', '超辣湘川菜', '深夜居酒屋', '一人食静谧角', '新式茶饮甜点'
  ];

  return (
    <div className="min-h-screen bg-[#FAF6EC] pb-12 text-slate-900 border-t-8 border-yellow-400">
      
      {/* Dynamic Header */}
      <header className="max-w-7xl mx-auto px-4 pt-8 pb-6">
        <div className="bg-slate-950 border-4 border-slate-950 p-6 rounded-3xl shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] relative overflow-hidden">
          {/* Subtle Cyber Grid Grid design on dark bar */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start space-x-2">
                <span className="bg-yellow-400 text-slate-950 font-black text-xxs px-2 py-0.5 rounded-sm uppercase tracking-widest border border-slate-950 animate-bounce">
                  搭子文化·深夜市井
                </span>
                <span className="text-white text-xs opacity-60">🕛 2026 寻味指南</span>
              </div>
              <h1 className="text-2xl sm:text-3.5xl font-black text-white tracking-tight mt-1">
                烟火搭子食光地图
              </h1>
              <p className="text-xs sm:text-sm text-yellow-300 font-medium tracking-tight mt-1">
                面向年轻饕餮与深夜搭子的扁平市井社交探索仪 —— 探秘属于我们自己的奇葩街巷美味！
              </p>
            </div>

            {/* Quick dashboard figures */}
            <div className="flex space-x-2">
              <div className="bg-white/10 text-white rounded-xl py-2 px-3.5 border border-white/10 text-center">
                <span className="block text-[8px] uppercase tracking-wider text-slate-400 font-bold">已收录秘店</span>
                <span className="text-base font-black text-yellow-400 font-mono">{restaurants.length}</span>
              </div>
              <div className="bg-white/10 text-white rounded-xl py-2 px-3.5 border border-white/10 text-center">
                <span className="block text-[8px] uppercase tracking-wider text-slate-400 font-bold">拼桌组局中</span>
                <span className="text-base font-black text-cyan-400 font-mono">
                  {restaurants.reduce((acc, current) => acc + current.gatherings.filter(g => g.status === 'gathering').length, 0)}
                </span>
              </div>
              <div className="bg-white/10 text-white rounded-xl py-2 px-3.5 border border-white/10 text-center">
                <span className="block text-[8px] uppercase tracking-wider text-slate-400 font-bold">达人活跃数</span>
                <span className="text-base font-black text-pink-400 font-mono">82</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Core View Area Map and Detail bento container */}
      <main className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Category filters + Interactive Map + Community Stream Wall (2/3 width) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Horizontal Category Pill buttons list */}
          <div className="bg-white border-4 border-slate-950 rounded-2xl p-3 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex items-center space-x-2.5 overflow-hidden">
            <span className="text-xs font-black text-slate-900 shrink-0 select-none">
              🏷️ 街区摊位筛选:
            </span>
            <div className="flex space-x-1.5 overflow-x-auto scrollbar-none py-1 flex-1 pr-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs font-black px-3 py-1.5 rounded-xl border-2 transition-all cursor-pointer shrink-0 ${
                    selectedCategory === cat 
                      ? 'bg-yellow-400 border-slate-950 text-slate-950 font-black translate-y-[1px]' 
                      : 'bg-[#FDFCFA] border-slate-200 text-slate-650 hover:bg-slate-50'
                  }`}
                >
                  {cat === '全部' ? '全部美食 ✨' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Core Interactive Visual Map SVG Canvas element */}
          <GourmetMap 
            restaurants={filteredRestaurants}
            selectedRestaurant={selectedRestaurant}
            onSelectRestaurant={(rest) => setSelectedRestaurant(rest)}
            onMapClickToCreate={handleMapClickToCreate}
            hoveredRestaurantId={hoveredRestaurantId}
            setHoveredRestaurantId={setHoveredRestaurantId}
          />

          {/* Bottom Community Wall with Leaderboards and Live broadcast posts */}
          <CommunityWall 
            restaurants={restaurants}
            logs={logs}
            onSelectRestaurant={(rest) => {
              setSelectedRestaurant(rest);
              // scroll right detail panel into mobile view if necessary
              const detailEl = document.getElementById('details-section-target');
              if (detailEl) detailEl.scrollIntoView({ behavior: 'smooth' });
            }}
          />

        </div>

        {/* Right Side: Detailed Restaurant View Sidebar + Reviews Tab + Groups board (1/3 width) */}
        <div id="details-section-target" className="space-y-6">
          <RestaurantDetail 
            restaurant={selectedRestaurant}
            onToggleStatus={handleToggleStatus}
            onOpenWeChat={handleOpenWeChat}
            onSubmitReview={handleReviewSubmit}
            onCreateGathering={handleCreateGatheringSubmit}
          />
        </div>

      </main>

      {/* Floating Interactive WeChat Wallet Pay Simulator */}
      <AnimatePresence>
        {selectedGathering && (
          <WeChatMockup 
            gathering={selectedGathering}
            onClose={() => setSelectedGathering(null)}
            onPaymentSuccess={handlePaymentSuccess}
          />
        )}
      </AnimatePresence>

      {/* Interactive Modal to Create a Brand New foodie Spot */}
      <AnimatePresence>
        {createCoords && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-45 p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white border-4 border-slate-950 rounded-3xl p-6 w-full max-w-md shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]"
            >
              <div className="flex justify-between items-center pb-3 border-b-2 border-slate-900 mb-4">
                <h3 className="text-sm sm:text-base font-black text-slate-900 flex items-center">
                  <Plus size={18} className="text-red-500 mr-1.5 shrink-0" />
                  <span>在街区坐标中「发掘全新美食神摊」</span>
                </h3>
                <button onClick={() => setCreateCoords(null)} className="text-slate-400 hover:text-slate-950 font-bold">✕</button>
              </div>

              <b class="text-[10px] text-slate-400 block mb-3 leading-snug">
                📍 恭喜您点亮了坐标 (X: {createCoords.x.toFixed(0)}, Y: {createCoords.y.toFixed(0)}) 的未定义美食街区，发掘独家常去或常驻神仙据点：
              </b>

              <form onSubmit={handleCreateSpotConfirm} className="space-y-3.5 text-xs text-left">
                <div>
                  <label className="block font-black text-slate-700 mb-0.5">🏷️ 海巢/摊位店名</label>
                  <input 
                    type="text" 
                    required
                    maxLength={20}
                    value={newSpotName}
                    onChange={(e) => setNewSpotName(e.target.value)}
                    placeholder="例：二胖立烤冷面与淀粉肠" 
                    className="w-full bg-slate-50 border border-slate-350 px-3 py-1.5 rounded-xl font-medium focus:outline-none focus:border-slate-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-black text-slate-700 mb-0.5">🍲 美食分类</label>
                    <select
                      value={newSpotCategory}
                      onChange={(e: any) => setNewSpotCategory(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-350 px-2 py-1.5 rounded-xl"
                    >
                      <option value="神级路边摊">神级路边摊 🪵</option>
                      <option value="烧烤大排档">烧烤大排档 🍢</option>
                      <option value="超辣湘川菜">超辣湘川菜 🔥</option>
                      <option value="深夜居酒屋">深夜居酒屋 🏮</option>
                      <option value="一人食静谧角">一人食静谧角 🍵</option>
                      <option value="新式茶饮甜点">新式茶饮甜点 🍋</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-black text-slate-700 mb-0.5">💰 粗估估算人均 (元)</label>
                    <input 
                      type="number" 
                      min={5}
                      max={500}
                      value={newSpotCost}
                      onChange={(e) => setNewSpotCost(Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-350 px-3 py-1.5 rounded-xl font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-black text-slate-700 mb-0.5">🗺️ 具体参考地址描述</label>
                  <input 
                    type="text" 
                    required
                    maxLength={40}
                    value={newSpotAddress}
                    onChange={(e) => setNewSpotAddress(e.target.value)}
                    placeholder="例如：立交桥底拐角右拐垃圾桶旁红色棚子"
                    className="w-full bg-slate-50 border border-slate-350 px-3 py-1.5 rounded-xl text-[11px] focus:outline-none focus:border-slate-900"
                  />
                </div>

                <div>
                  <label className="block font-black text-slate-700 mb-0.5">✨ 奇妙爆料描述</label>
                  <textarea 
                    required
                    rows={2}
                    maxLength={80}
                    value={newSpotDescr}
                    onChange={(e) => setNewSpotDescr(e.target.value)}
                    placeholder="二胖每天下午四点推车出摊，极品的炭烤秘酱。配有的洋葱非常解腻，配冰啤一绝！"
                    className="w-full bg-slate-50 border border-slate-350 px-3 py-1.5 rounded-xl text-[11px] focus:outline-none focus:border-slate-900 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-black border-2 border-slate-950 rounded-xl shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                >
                  🚀 标注这摊已拔草打卡并公布！
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Aesthetic Footer Branding Area */}
      <footer className="max-w-7xl mx-auto px-4 mt-12 text-center text-slate-400 font-mono text-xxs">
        <div className="border-t border-dashed border-slate-300 pt-6">
          <p>烟火搭子食光地图 - 拒绝无聊大众点评，拼桌开吃即是缘分</p>
          <p className="mt-1">Crafted with ❤️ for Young Foodies and Companion Seekers · 孤单经济克星 · 2026</p>
        </div>
      </footer>

    </div>
  );
}
