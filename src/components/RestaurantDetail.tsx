import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Restaurant, Gathering, Review, QuirkyScores, RestaurantCategory } from '../types';
import { Flame, Star, ShoppingBag, ShieldCheck, Tag, Sparkles, Navigation, Plus, MessageSquare, ChevronRight, HelpCircle } from 'lucide-react';

interface RestaurantDetailProps {
  restaurant: Restaurant | null;
  onToggleStatus: (id: string, status: 'want_to_go' | 'visited' | 'none') => void;
  onOpenWeChat: (gathering: Gathering) => void;
  onSubmitReview: (id: string, review: Omit<Review, 'id' | 'date' | 'likes'>) => void;
  onCreateGathering: (id: string, gathering: Omit<Gathering, 'id' | 'restaurantId' | 'restaurantName' | 'status' | 'enrolledUsers' | 'currentPeople'>) => void;
}

export default function RestaurantDetail({
  restaurant,
  onToggleStatus,
  onOpenWeChat,
  onSubmitReview,
  onCreateGathering
}: RestaurantDetailProps) {
  const [activeTab, setActiveTab] = useState<'info' | 'gathering' | 'review'>('info');

  // Review Form state
  const [reviewName, setReviewName] = useState('');
  const [reviewContent, setReviewContent] = useState('');
  const [reviewSmokiness, setReviewSmokiness] = useState(5);
  const [reviewCompanion, setReviewCompanion] = useState(5);
  const [reviewWallet, setReviewWallet] = useState(5);
  const [reviewChatter, setReviewChatter] = useState(5);
  const [reviewAnxiety, setReviewAnxiety] = useState(5);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // Gathering Form state
  const [showGatheringForm, setShowGatheringForm] = useState(false);
  const [gatheringTitle, setGatheringTitle] = useState('');
  const [gatheringDescr, setGatheringDescr] = useState('');
  const [gatheringTime, setGatheringTime] = useState('今晚 20:00');
  const [gatheringMax, setGatheringMax] = useState(6);
  const [gatheringPrepay, setGatheringPrepay] = useState(20);
  const [hostType, setHostType] = useState<'user' | 'merchant'>('user');

  if (!restaurant) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-slate-50 border-4 border-dashed border-slate-350 rounded-3xl">
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="text-5xl mb-4"
        >
          🍜
        </motion.div>
        <h3 className="text-base font-black text-slate-800">未解锁星宿摊位</h3>
        <p className="text-xs text-slate-400 max-w-xs mt-2 leading-relaxed">
          点击地图上的火炉、酒馆等奇特标示，或直接点击空白街区创建你的私巢，探索充满烟火气的美食搭子故事！
        </p>
      </div>
    );
  }

  // Pre-configured tags for easy tagging
  const potentialTags = [
    '爆辣汗飞', '老板相声', '落座变搭子', '深夜不锁门', '落脚拼桌', '社交天花板', '省钱包不死', '充电口管饱'
  ];

  const toggleFormTag = (t: string) => {
    if (selectedTags.includes(t)) {
      setSelectedTags(selectedTags.filter(x => x !== t));
    } else {
      setSelectedTags([...selectedTags, t]);
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewContent.trim()) {
      alert("请填写吃货名称与奇葩毒舌吐槽内容！");
      return;
    }

    onSubmitReview(restaurant.id, {
      userName: reviewName,
      userAvatar: `https://api.dicebear.com/7.x/pixel-art/svg?seed=${encodeURIComponent(reviewName)}`,
      content: reviewContent,
      isFriend: Math.random() > 0.4, // Randomly flag some as circle of friend
      scores: {
        smokiness: reviewSmokiness,
        companionFriendly: reviewCompanion,
        walletSurvival: reviewWallet,
        chatterBox: reviewChatter,
        socialAnxietySafe: reviewAnxiety
      },
      selectedTags: selectedTags
    });

    // Reset Form
    setReviewName('');
    setReviewContent('');
    setSelectedTags([]);
  };

  const handleGatheringSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gatheringTitle.trim() || !gatheringDescr.trim()) {
      alert("请填写组局主题与召唤宣言！");
      return;
    }

    onCreateGathering(restaurant.id, {
      title: gatheringTitle,
      description: gatheringDescr,
      time: gatheringTime,
      maxPeople: Number(gatheringMax),
      prePayAmount: Number(gatheringPrepay),
      hostName: hostType === 'merchant' ? `${restaurant.name} (官方主理)` : `${gatheringTitle.substring(0, 3)}主理人`,
      hostAvatar: hostType === 'merchant' 
        ? 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=50&auto=format&fit=crop'
        : `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(gatheringTitle)}`,
      hostType: hostType
    });

    // Reset Form
    setGatheringTitle('');
    setGatheringDescr('');
    setShowGatheringForm(false);
  };

  const availableGatherings = restaurant.gatherings.filter(g => g.status === 'gathering');

  const metricDescriptions = {
    smokiness: restaurant.scores.smokiness > 8 ? '大风大炉烟雾环绕 (极旺)' : restaurant.scores.smokiness > 4 ? '正常后厨油烟 (适中)' : '无火冷淡高级风 (温和)',
    companion: restaurant.scores.companionFriendly > 8 ? '拼单拼图认识一圈 (极高)' : restaurant.scores.companionFriendly > 4 ? '搭台拼着吃可搭话 (不错)' : '各吃各的严禁看手机 (静默)',
    wallet: restaurant.scores.walletSurvival > 8 ? '吃不倒百元饱腹 (划算)' : restaurant.scores.walletSurvival > 4 ? '丰俭由人百八十 (合理)' : '吃完可能洗盘子 (略奢侈)',
    chatter: restaurant.scores.chatterBox > 8 ? '老板讲双口相声拉长哨 (话多)' : restaurant.scores.chatterBox > 4 ? '日常吆喝极度精神 (正常)' : '面无表情按铃送饭 (无交互)',
    anxiety: restaurant.scores.socialAnxietySafe > 8 ? '真空隔断完全自助 (极安逸)' : restaurant.scores.socialAnxietySafe > 4 ? '点单扫码后厨自送 (适中)' : '社死边缘必须喊麦 (高社交)'
  };

  return (
    <div className="bg-white border-4 border-slate-950 rounded-3xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] flex flex-col h-full font-sans">
      
      {/* Visual Header Image Banner */}
      <div className="relative h-44 bg-slate-900 border-b-4 border-slate-950 overflow-hidden">
        <img 
          src={restaurant.image} 
          alt={restaurant.name}
          className="w-full h-full object-cover filter brightness-90 hover:scale-105 transition-transform duration-500" 
          referrerPolicy="no-referrer"
        />
        {/* Category sticker Badge */}
        <span className="absolute top-3 left-3 bg-[#f59e0b] border-2 border-slate-950 font-black text-[10px] text-slate-950 px-2 py-1 rounded-sm shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] uppercase tracking-wider">
          {restaurant.category}
        </span>
        {/* Heat Badge */}
        <span className="absolute top-3 right-3 bg-red-500 border-2 border-slate-950 font-mono font-black text-[10px] text-white px-2 py-1 rounded-sm shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
          🔥 热度值: {restaurant.heatIndex}
        </span>

        {/* Action button triggers for Visited Annotation Status */}
        <div className="absolute bottom-3 right-3 flex space-x-2">
          <button
            onClick={() => onToggleStatus(restaurant.id, restaurant.status === 'visited' ? 'none' : 'visited')}
            className={`px-3 py-1.5 rounded-xl border-2 border-slate-950 text-xs font-black transition-all cursor-pointer shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-x-0.5 active:translate-y-0.5 ${
              restaurant.status === 'visited'
                ? 'bg-emerald-400 text-slate-950'
                : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {restaurant.status === 'visited' ? '已拔草标注 ✓' : '标注已探店'}
          </button>
          
          <button
            onClick={() => onToggleStatus(restaurant.id, restaurant.status === 'want_to_go' ? 'none' : 'want_to_go')}
            className={`px-3 py-1.5 rounded-xl border-2 border-slate-950 text-xs font-black transition-all cursor-pointer shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] active:translate-x-0.5 active:translate-y-0.5 ${
              restaurant.status === 'want_to_go'
                ? 'bg-amber-300 text-slate-950'
                : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {restaurant.status === 'want_to_go' ? '种草中 ★' : '种草想去'}
          </button>
        </div>
      </div>

      {/* Title & Core Address Section */}
      <div className="p-4 bg-[#FFFAE6] border-b-4 border-slate-950">
        <h2 className="text-lg font-black text-slate-900 tracking-tight leading-snug">
          {restaurant.name}
        </h2>
        <p className="text-xs text-slate-600 mt-1 lines-clamp-2 leading-relaxed italic">
          “{restaurant.descr}”
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1">
          {restaurant.tags.map((t, i) => (
            <span key={i} className="text-[9px] font-black bg-white border border-slate-950 rounded px-1.5 py-0.5 text-slate-800 shadow-xs">
              ⚡ {t}
            </span>
          ))}
        </div>
        <p className="text-[10px] text-slate-500 font-mono mt-2.5 flex items-center">
          <Navigation size={12} className="mr-1 text-[#f59e0b]" /> 地址：{restaurant.address}
        </p>
      </div>

      {/* Tabs navigation */}
      <div className="bg-slate-950 p-1 flex justify-between space-x-1 border-b-2 border-slate-950">
        {[
          { key: 'info', label: '📊 奇葩口碑数值' },
          { key: 'gathering', label: `🍢 拼单组局 (${restaurant.gatherings.length})` },
          { key: 'review', label: `💬 毒舌爆料 (${restaurant.reviews.length})` }
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key as any)}
            className={`flex-1 py-2 text-[11px] font-black tracking-tight rounded-xl transition-all cursor-pointer ${
              activeTab === t.key 
                ? 'bg-yellow-400 text-slate-950 shadow-inner' 
                : 'text-white hover:bg-white/10'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Panels Contents */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        
        {/* Tab 1: Quirky Metrics Rating Charts (Different from Meituan) */}
        {activeTab === 'info' && (
          <div className="space-y-4">
            <div className="bg-yellow-50/50 p-3 rounded-2xl border border-yellow-300/30 text-[10px] leading-relaxed text-slate-600 flex items-start space-x-1.5">
              <Sparkles size={14} className="text-yellow-500 shrink-0 mt-0.5" />
              <span>本系统拒绝传统的“无聊无脑五星差评”，专设<b>5大烟火气维度</b>评分，让独行侠与社交狂欢者完美找到自我本能位置！</span>
            </div>

            {/* Quirky interactive Sliders */}
            <div className="space-y-3.5 pt-1">
              {/* Metric 1 */}
              <div>
                <div className="flex justify-between items-center text-xs text-slate-700 font-black mb-1">
                  <span>💨 街边烟火熏气指数 (0-10)</span>
                  <span className="font-mono text-xs bg-amber-100 border border-amber-300 text-amber-700 px-1.5 rounded-sm">
                    {restaurant.scores.smokiness} 层
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden border border-slate-300">
                  <div className="bg-gradient-to-r from-orange-400 to-amber-500 h-full" style={{ width: `${restaurant.scores.smokiness * 10}%` }}></div>
                </div>
                <span className="text-[10px] text-slate-400 block mt-0.5 leading-none">{metricDescriptions.smokiness}</span>
              </div>

              {/* Metric 2 */}
              <div>
                <div className="flex justify-between items-center text-xs text-slate-700 font-black mb-1">
                  <span>👥 拼桌搭子社交契合度 (0-10)</span>
                  <span className="font-mono text-xs bg-indigo-100 border border-indigo-300 text-indigo-700 px-1.5 rounded-sm">
                    {restaurant.scores.companionFriendly} 级
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden border border-slate-300">
                  <div className="bg-gradient-to-r from-indigo-400 to-violet-500 h-full" style={{ width: `${restaurant.scores.companionFriendly * 10}%` }}></div>
                </div>
                <span className="text-[10px] text-slate-400 block mt-0.5 leading-none">{metricDescriptions.companion}</span>
              </div>

              {/* Metric 3 */}
              <div>
                <div className="flex justify-between items-center text-xs text-slate-700 font-black mb-1">
                  <span>👛 钱包饱腹后活命机率 (0-10)</span>
                  <span className="font-mono text-xs bg-emerald-100 border border-emerald-300 text-emerald-700 px-1.5 rounded-sm">
                    {restaurant.scores.walletSurvival} 折
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden border border-slate-300">
                  <div className="bg-gradient-to-r from-emerald-400 to-teal-500 h-full" style={{ width: `${restaurant.scores.walletSurvival * 10}%` }}></div>
                </div>
                <span className="text-[10px] text-slate-400 block mt-0.5 leading-none">{metricDescriptions.wallet}</span>
              </div>

              {/* Metric 4 */}
              <div>
                <div className="flex justify-between items-center text-xs text-slate-700 font-black mb-1">
                  <span>🗣️ 掌柜唠嗑讲段子指数 (0-10)</span>
                  <span className="font-mono text-xs bg-pink-100 border border-pink-300 text-pink-700 px-1.5 rounded-sm">
                    {restaurant.scores.chatterBox} 分
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden border border-slate-300">
                  <div className="bg-gradient-to-r from-pink-400 to-rose-500 h-full" style={{ width: `${restaurant.scores.chatterBox * 10}%` }}></div>
                </div>
                <span className="text-[10px] text-slate-400 block mt-0.5 leading-none">{metricDescriptions.chatter}</span>
              </div>

              {/* Metric 5 */}
              <div>
                <div className="flex justify-between items-center text-xs text-slate-700 font-black mb-1">
                  <span>🛡️ 社恐患者免叨扰厚度 (0-10)</span>
                  <span className="font-mono text-xs bg-teal-100 border border-teal-300 text-teal-700 px-1.5 rounded-sm">
                    {restaurant.scores.socialAnxietySafe} 米
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden border border-slate-300">
                  <div className="bg-gradient-to-r from-teal-400 to-cyan-500 h-full" style={{ width: `${restaurant.scores.socialAnxietySafe * 10}%` }}></div>
                </div>
                <span className="text-[10px] text-slate-400 block mt-0.5 leading-none">{metricDescriptions.anxiety}</span>
              </div>
            </div>

            <div className="pt-2">
              <div className="bg-slate-50 border-2 border-slate-950 rounded-2xl p-3 flex justify-between items-center">
                <div>
                  <h4 className="text-xs font-black text-slate-800">消费账单指数</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">人均实际消费估算约</p>
                </div>
                <div className="text-lg font-black text-slate-900 border-l border-slate-300 pl-4">
                  ¥ {restaurant.averageCost} <span className="text-[9px] font-normal text-slate-500 inline-block align-middle">/人</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Gathering Boards */}
        {activeTab === 'gathering' && (
          <div className="space-y-4">
            
            {/* Settle/Group button trigger */}
            <div className="flex justify-between items-center">
              <p className="text-xs font-black text-slate-700">附近活跃的食光餐桌</p>
              {!showGatheringForm && (
                <button
                  onClick={() => setShowGatheringForm(true)}
                  className="bg-red-400 hover:bg-red-500 text-slate-950 border-2 border-slate-950 rounded-xl px-2.5 py-1 text-[11px] font-black cursor-pointer shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                >
                  ＋ 闪击组局
                </button>
              )}
            </div>

            {/* Start Gathering Creator Form */}
            {showGatheringForm && (
              <motion.form 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                onSubmit={handleGatheringSubmit}
                className="bg-yellow-50 border-2 border-slate-950 rounded-2xl p-3.5 space-y-3"
              >
                <div className="flex justify-between items-center sm:pb-1">
                  <h4 className="text-xs font-black text-slate-900">🔥 创建我的主理人饭局</h4>
                  <button type="button" onClick={() => setShowGatheringForm(false)} className="text-slate-450 hover:text-slate-950 font-bold">✕</button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[9px] font-black text-slate-700 mb-0.5">主理人身份</label>
                    <select
                      value={hostType}
                      onChange={(e: any) => setHostType(e.target.value)}
                      className="w-full bg-white border border-slate-350 text-[10px] px-2 py-1 rounded"
                    >
                      <option value="user">拼单达人局 (个人)</option>
                      <option value="merchant">商家促销局 (商户)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[9px] font-black text-slate-700 mb-0.5">聚会时间</label>
                    <input 
                      type="text" 
                      required
                      value={gatheringTime}
                      onChange={(e) => setGatheringTime(e.target.value)}
                      placeholder="例：今晚20:00"
                      className="w-full bg-white border border-slate-350 text-[10px] px-2 py-1 rounded"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] font-black text-slate-700 mb-0.5">饭局主题</label>
                  <input 
                    type="text" 
                    required
                    maxLength={20}
                    value={gatheringTitle}
                    onChange={(e) => setGatheringTitle(e.target.value)}
                    placeholder="例：深夜烤脑花不吃蒜免谈同盟局" 
                    className="w-full bg-white border border-slate-350 text-[10px] px-2 py-1 rounded focus:outline-none focus:border-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-black text-slate-700 mb-0.5">召唤宣言（说明AA或凑单规则）</label>
                  <textarea 
                    required
                    rows={2}
                    value={gatheringDescr}
                    maxLength={100}
                    onChange={(e) => setGatheringDescr(e.target.value)}
                    placeholder="例：不吃蒜求求别来！现场大钢签烤肉配冰啤酒，预计人均50多，提前付20防止跑单..."
                    className="w-full bg-white border border-slate-350 text-[10px] px-2 py-1 rounded focus:outline-none focus:border-slate-900 resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[9px] font-black text-slate-700 mb-0.5">招募最大人数</label>
                    <input 
                      type="number" 
                      min={2}
                      max={20}
                      value={gatheringMax}
                      onChange={(e) => setGatheringMax(Number(e.target.value))}
                      className="w-full bg-white border border-slate-350 text-[10px] px-2 py-1 rounded"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-black text-slate-700 mb-0.5">报名预付AA押金 (¥)</label>
                    <input 
                      type="number" 
                      min={0}
                      max={500}
                      value={gatheringPrepay}
                      onChange={(e) => setGatheringPrepay(Number(e.target.value))}
                      className="w-full bg-white border border-slate-350 text-[10px] px-2 py-1 rounded"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-yellow-400 hover:bg-yellow-500 text-slate-900 border-2 border-slate-900 rounded-xl text-xs font-black shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                >
                  🚀 闪击广播该酒肉饭局！
                </button>
              </motion.form>
            )}

            {/* List of active tables */}
            {availableGatherings.length === 0 ? (
              <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-2xl py-8 text-center px-4">
                <p className="text-[11px] text-slate-500">暂时为空或酒肉之朋都在午夜出没...</p>
                <button
                  onClick={() => setShowGatheringForm(true)}
                  className="mt-2.5 text-[10px] font-black text-red-500 hover:underline"
                >
                  成为第一桌主理人 ❯
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {availableGatherings.map((g) => (
                  <div 
                    key={g.id} 
                    className="bg-[#FFFFF0] border-2 border-slate-950 rounded-2xl p-3.5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-2.5"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex items-center space-x-2">
                        <img 
                          src={g.hostAvatar} 
                          alt={g.hostName} 
                          className="w-7 h-7 rounded-full border border-slate-900 bg-white"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <p className="text-[10px] font-black text-slate-800 flex items-center">
                            {g.hostName}
                            {g.hostType === 'merchant' && (
                              <span className="scale-90 ml-1 bg-indigo-500 text-white text-[7px] px-1 rounded-sm">官方</span>
                            )}
                          </p>
                          <span className="text-[8px] text-slate-450 block">{g.time}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-[11px] font-mono text-red-600 font-extrabold block">
                          AA预付: ¥{g.prePayAmount}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-black text-slate-950 line-clamp-1">
                        {g.title}
                      </h4>
                      <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed mt-0.5">
                        {g.description}
                      </p>
                    </div>

                    {/* Member Avatars Enrolled */}
                    <div className="flex justify-between items-center bg-white border border-slate-100 rounded-xl p-2">
                      <div className="flex -space-x-1.5 overflow-hidden">
                        {g.enrolledUsers.map((member, mil) => (
                          <img 
                            key={mil} 
                            src={member.avatar} 
                            title={`${member.name} (${member.paid ? 'AA钱已付' : '缺钱'})`}
                            alt={member.name} 
                            className="w-5 h-5 rounded-full border border-slate-900 bg-slate-50"
                            referrerPolicy="no-referrer"
                          />
                        ))}
                        {g.maxPeople - g.currentPeople > 0 && (
                          <div className="w-5 h-5 rounded-full border border-slate-350 bg-slate-100 flex items-center justify-center text-[7px] font-black text-slate-500">
                            +{g.maxPeople - g.currentPeople}
                          </div>
                        )}
                      </div>
                      <span className="text-[9px] font-bold text-slate-650 font-mono">
                        {g.currentPeople} / {g.maxPeople} 位搭子
                      </span>
                    </div>

                    {/* Button to scan QR/join mini program payment */}
                    <button
                      onClick={() => onOpenWeChat(g)}
                      className="w-full py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white border border-slate-950 rounded-xl text-[10px] font-black cursor-pointer flex items-center justify-center space-x-1 shadow-sm active:translate-x-0.5 active:translate-y-0.5"
                    >
                      <img src="https://api.dicebear.com/7.x/identicon/svg?seed=wechat" className="w-3.5 h-3.5 bg-white rounded-full p-0.5 mr-1" alt="wc" />
                      <span>微信小程序：一键AA快捷报名支付</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Reviews with Quirky Sliders Form */}
        {activeTab === 'review' && (
          <div className="space-y-4">
            
            {/* Custom Review submission Form */}
            <form onSubmit={handleReviewSubmit} className="bg-slate-50 border-2 border-slate-950 rounded-2xl p-3.5 space-y-3">
              <h4 className="text-xs font-black text-slate-900 flex items-center">
                <Star size={14} className="text-yellow-500 mr-1" /> 投稿已探店奇葩评价
              </h4>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[9px] font-black text-slate-700">饕餮大号/网名</label>
                  <input 
                    type="text" 
                    required
                    value={reviewName}
                    maxLength={10}
                    onChange={(e) => setReviewName(e.target.value)}
                    placeholder="例: 深夜麻辣烫大王" 
                    className="w-full bg-white border border-slate-300 text-[10px] px-2 py-1 rounded"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-black text-slate-700">奇闻趣味标签</label>
                  <div className="flex gap-1 overflow-x-auto py-1 scrollbar-none">
                    {potentialTags.map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => toggleFormTag(t)}
                        className={`text-[8px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
                          selectedTags.includes(t) 
                            ? 'bg-slate-900 text-white' 
                            : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-black text-slate-700">毒舌/赞赏吐酸水点评</label>
                <textarea 
                  required
                  rows={2}
                  maxLength={120}
                  value={reviewContent}
                  onChange={(e) => setReviewContent(e.target.value)}
                  placeholder="这里的烤脑花是魔鬼辣！舌头被陈叔的干碟辣得跳迪斯科。不过和拼桌姐妹聊得很爽..." 
                  className="w-full bg-white border border-slate-300 text-[10px] px-2 py-1.5 rounded focus:outline-none focus:border-slate-900 resize-none leading-relaxed"
                />
              </div>

              {/* Slider ratings in form */}
              <div className="bg-white border border-slate-200 rounded-xl p-2.5 space-y-2 text-[9px]">
                <p className="font-bold text-slate-650 pb-1 border-b border-dashed border-slate-100">奇葩个性打分 (滑动打分)</p>
                
                <div className="flex items-center justify-between">
                  <span>💨 街头烟火熏气 ({reviewSmokiness})</span>
                  <input type="range" min="0" max="10" step="1" value={reviewSmokiness} onChange={(e) => setReviewSmokiness(Number(e.target.value))} className="w-24 accent-orange-500" />
                </div>
                <div className="flex items-center justify-between">
                  <span>👥 拼桌落座搭子度 ({reviewCompanion})</span>
                  <input type="range" min="0" max="10" step="1" value={reviewCompanion} onChange={(e) => setReviewCompanion(Number(e.target.value))} className="w-24 accent-indigo-500" />
                </div>
                <div className="flex items-center justify-between">
                  <span>👛 钱包活命机率 ({reviewWallet})</span>
                  <input type="range" min="0" max="10" step="1" value={reviewWallet} onChange={(e) => setReviewWallet(Number(e.target.value))} className="w-24 accent-emerald-500" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-black rounded-xl cursor-pointer"
              >
                📝 给陈叔/这家摊位上一课！
              </button>
            </form>

            {/* List of existing Reviews */}
            <div className="space-y-3.5 pt-1">
              {restaurant.reviews.map((rev) => (
                <div key={rev.id} className="border-b border-dashed border-slate-200 pb-3 last:border-0 last:pb-0 space-y-1.5">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-1.5">
                      <img 
                        src={rev.userAvatar} 
                        alt={rev.userName} 
                        className="w-5.5 h-5.5 rounded-full border border-slate-900 bg-slate-200"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <span className="text-[10px] font-black text-slate-800 block leading-tight">{rev.userName}</span>
                        <span className="text-[8px] text-slate-400 block font-mono">{rev.date}</span>
                      </div>
                    </div>
                    {rev.isFriend && (
                      <span className="bg-indigo-50 border border-indigo-200 text-indigo-700 text-[8px] px-1 py-0.5 rounded-sm font-black">
                        圈子好友点评
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] text-slate-700 leading-relaxed bg-[#f8fafc] border border-slate-100 rounded-xl p-2.5">
                    {rev.content}
                  </p>

                  <div className="flex flex-wrap gap-1">
                    {rev.selectedTags.map((tag, tIdx) => (
                      <span key={tIdx} className="text-[8px] font-bold bg-[#eff6ff] text-blue-600 px-1.5 py-0.5 rounded border border-blue-200/50">
                        # {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-between items-center text-[9px] text-slate-400 pt-0.5 font-mono">
                    <div className="flex space-x-2">
                      <span>💨 烟火:{rev.scores.smokiness}</span>
                      <span>👥 社交:{rev.scores.companionFriendly}</span>
                      <span>👛 活命:{rev.scores.walletSurvival}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
