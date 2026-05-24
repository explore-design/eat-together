import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Restaurant, RestaurantCategory } from '../types';
import { Compass, Plus, Flame, MapPin, Sparkles, Navigation, Info, Users, RotateCcw } from 'lucide-react';

interface GourmetMapProps {
  restaurants: Restaurant[];
  selectedRestaurant: Restaurant | null;
  onSelectRestaurant: (restaurant: Restaurant) => void;
  onMapClickToCreate: (x: number, y: number) => void;
  hoveredRestaurantId: string | null;
  setHoveredRestaurantId: (id: string | null) => void;
}

export default function GourmetMap({
  restaurants,
  selectedRestaurant,
  onSelectRestaurant,
  onMapClickToCreate,
  hoveredRestaurantId,
  setHoveredRestaurantId,
}: GourmetMapProps) {
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [showHelperToast, setShowHelperToast] = useState(true);

  // Mock walking buddies on the map
  const [buddies, setBuddies] = useState<Array<{ id: number; name: string; avatar: string; x: number; y: number; angle: number }>>([
    { id: 1, name: '小路', avatar: '🦊', x: 26, y: 39, angle: 0 },
    { id: 2, name: '阿明', avatar: '🐼', x: 67, y: 27, angle: 0 },
    { id: 3, name: '琪琪', avatar: '🐰', x: 45, y: 69, angle: 0 },
  ]);

  // Keep avatars moving slightly to simulate "live foodies" roaming
  useEffect(() => {
    const timer = setInterval(() => {
      setBuddies(prev => prev.map(b => {
        const nextAngle = b.angle + (Math.random() - 0.5) * 0.8;
        // Wander around original spot
        const speed = 0.3;
        let dx = Math.cos(nextAngle) * speed;
        let dy = Math.sin(nextAngle) * speed;
        
        let nx = b.x + dx;
        let ny = b.y + dy;
        
        // Boundaries
        if (nx < 5 || nx > 95) nx = b.x - dx;
        if (ny < 5 || ny > 95) ny = b.y - dy;

        return { ...b, x: nx, y: ny, angle: nextAngle };
      }));
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  // Category markers
  const getCategoryIcon = (category: RestaurantCategory) => {
    switch (category) {
      case '神级路边摊': return '🪵';
      case '烧烤大排档': return '🍢';
      case '超辣湘川菜': return '🔥';
      case '深夜居酒屋': return '🏮';
      case '一人食静谧角': return '🍵';
      case '新式茶饮甜点': return '🍋';
      default: return '📍';
    }
  };

  const getCategoryBadgeClass = (category: RestaurantCategory) => {
    switch (category) {
      case '神级路边摊': return 'bg-amber-100 border-amber-600 text-amber-800';
      case '烧烤大排档': return 'bg-orange-100 border-orange-600 text-orange-800';
      case '超辣湘川菜': return 'bg-red-100 border-red-600 text-red-800';
      case '深夜居酒屋': return 'bg-indigo-100 border-indigo-600 text-indigo-800';
      case '一人食静谧角': return 'bg-emerald-100 border-emerald-600 text-emerald-800';
      case '新式茶饮甜点': return 'bg-pink-100 border-pink-600 text-pink-800';
    }
  };

  // Drag listeners for map panning
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('.map-marker-btn') || (e.target as HTMLElement).closest('.map-control-btn')) {
      return; // Do not drag when clicking markers or control buttons
    }
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) return;
    
    // Check if clicked directly on marker
    if ((e.target as HTMLElement).closest('.map-marker-btn')) return;

    // Get click coords relative to the map canvas bounding rect
    const mapElement = e.currentTarget.querySelector('.map-render-canvas');
    if (!mapElement) return;

    const rect = mapElement.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * 100;
    const clickY = ((e.clientY - rect.top) / rect.height) * 100;

    // Boundary check
    if (clickX >= 0 && clickX <= 100 && clickY >= 0 && clickY <= 100) {
      onMapClickToCreate(clickX, clickY);
    }
  };

  const resetPanZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  return (
    <div className="relative w-full h-[520px] bg-[#FAF8F5] border-4 border-slate-950 rounded-3xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] select-none">
      
      {/* Decorative Compass Label */}
      <div className="absolute top-4 left-4 z-20 flex items-center space-x-1 px-3 py-1.5 bg-yellow-400 border-2 border-slate-950 rounded-xl font-mono text-xs font-black text-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] uppercase">
        <Compass size={14} className="animate-spin" style={{ animationDuration: '9s' }} />
        <span>烟火大都会·食光星宿图</span>
      </div>

      {/* Alert Header Notification */}
      <AnimatePresence>
        {showHelperToast && (
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="absolute top-16 left-4 z-20 max-w-xs flex items-center justify-between p-2.5 bg-slate-900 text-white rounded-xl text-[10px] leading-snug border-2 border-slate-950 shadow-[2px_2px_0px_0px_rgba(250,204,21,1)]"
          >
            <div className="flex items-center space-x-1.5 pr-2">
              <Sparkles size={14} className="text-yellow-400 shrink-0" />
              <span>双指缩放或拖拽地图查看更多神摊！<b>双击/点击空白处</b>即可创建你的秘宝食店</span>
            </div>
            <button onClick={() => setShowHelperToast(false)} className="text-amber-400 font-bold hover:text-white px-1">
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Map Indicators for Districts */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="absolute top-1/4 left-1/4 text-[10px] font-black tracking-widest text-slate-400/50 uppercase border border-dashed border-slate-300 rounded px-1">市井老饕区</div>
        <div className="absolute bottom-1/4 right-1/4 text-[10px] font-black tracking-widest text-slate-400/50 uppercase border border-dashed border-slate-300 rounded px-1">网红霓虹街区</div>
        <div className="absolute top-12 right-1/3 text-[10px] font-black tracking-widest text-slate-400/50 uppercase border border-dashed border-slate-300 rounded px-1">摩登轻奢里</div>
        <div className="absolute bottom-1/3 left-12 text-[10px] font-black tracking-widest text-slate-400/50 uppercase border border-dashed border-slate-300 rounded px-1">慢行竹林幽静</div>
      </div>

      {/* Control buttons */}
      <div className="absolute bottom-4 right-4 z-20 flex flex-col space-y-2">
        <button 
          onClick={() => setZoom(prev => Math.min(prev + 0.25, 2))}
          className="map-control-btn w-10 h-10 flex items-center justify-center bg-white border-2 border-slate-950 rounded-xl font-bold text-slate-800 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-yellow-100 active:translate-x-0.5 active:translate-y-0.5"
          title="放大"
        >
          ＋
        </button>
        <button 
          onClick={() => setZoom(prev => Math.max(prev - 0.25, 0.75))}
          className="map-control-btn w-10 h-10 flex items-center justify-center bg-white border-2 border-slate-950 rounded-xl font-bold text-slate-800 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-yellow-100 active:translate-x-0.5 active:translate-y-0.5"
          title="缩小"
        >
          －
        </button>
        <button 
          onClick={resetPanZoom}
          className="map-control-btn w-10 h-10 flex items-center justify-center bg-white border-2 border-slate-950 rounded-xl font-bold text-slate-850 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-yellow-100 active:translate-x-0.5 active:translate-y-0.5"
          title="重置"
        >
          <RotateCcw size={16} />
        </button>
      </div>

      {/* Actual Drag-Pan Canvas Container */}
      <div 
        className={`w-full h-full cursor-grab active:cursor-grabbing relative overflow-hidden ${isDragging ? 'grabbing' : ''}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onClick={handleMapClick}
      >
        <motion.div 
          className="map-render-canvas absolute origin-center w-[120%] h-[120%] left-[-10%] top-[-10%]"
          animate={{ x: pan.x, y: pan.y, scale: zoom }}
          transition={{ type: 'spring', stiffness: 200, damping: 25 }}
        >
          {/* Grid Background */}
          <div className="absolute inset-0 bg-[#FFFDF9] opacity-[0.98]" style={{ 
            backgroundImage: `radial-gradient(#CBD5E1 1.5px, transparent 1.5px)`, 
            backgroundSize: '24px 24px' 
          }} />

          {/* Decorative Comic-Style Streets (drawn with vector SVG lines) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
            {/* Bold Main Street Lines */}
            <path d="M 0 450 Q 400 350 1200 480" fill="none" stroke="#64748B" strokeWidth="8" strokeLinecap="round" />
            <path d="M 0 450 Q 400 350 1200 480" fill="none" stroke="#E2E8F0" strokeWidth="4" strokeLinecap="round" />

            <path d="M 200 0 L 320 1200" fill="none" stroke="#64748B" strokeWidth="8" strokeLinecap="round" />
            <path d="M 200 0 L 320 1200" fill="none" stroke="#E2E8F0" strokeWidth="4" strokeLinecap="round" />

            <path d="M 600 0 C 450 400 800 600 700 1200" fill="none" stroke="#64748B" strokeWidth="7" strokeLinecap="round" />
            <path d="M 600 0 C 450 400 800 600 700 1200" fill="none" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />

            <path d="M 0 800 C 400 800 600 950 1200 900" fill="none" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
            <path d="M 0 800 C 400 800 600 950 1200 900" fill="none" stroke="#E2E8F0" strokeWidth="2.5" strokeLinecap="round" />

            {/* Street labels */}
            <text x="50" y="440" fill="#94A3B8" fontSize="10" fontWeight="900" className="uppercase tracking-widest font-mono">Chili Street / 火红湘辣街</text>
            <text x="330" y="700" fill="#94A3B8" fontSize="10" fontWeight="900" className="uppercase tracking-widest font-mono transform rotate-[78deg]">Midnight Roast Lane / 深夜烤串巷</text>
            <text x="800" y="740" fill="#94A3B8" fontSize="10" fontWeight="900" className="uppercase tracking-widest font-mono">Breeze Courtyard / 微醺院街</text>
            <text x="80" y="790" fill="#94A3B8" fontSize="10" fontWeight="900" className="uppercase tracking-widest font-mono">Whispering Bamboo Lane / 碎碎竹径</text>
          </svg>

          {/* Steam/Smoke particles rising continuously from grilling locations */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {restaurants.map((rest) => {
              // Add floating smoke bubbles for high-smokiness spots
              if (rest.scores.smokiness < 7) return null;
              return (
                <div 
                  key={`smoke-${rest.id}`}
                  style={{ left: `${rest.x}%`, top: `${rest.y}%` }}
                  className="absolute"
                >
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="absolute w-4 h-4 bg-slate-400/20 rounded-full blur-[1.5px]"
                      // Delay staggered animation
                      initial={{ y: -10, x: (i - 1) * 6, scale: 0.3, opacity: 0.8 }}
                      animate={{ 
                        y: -50 - (i * 12), 
                        x: (i - 1) * 8 + (Math.sin(i) * 15), 
                        scale: 1.5 + (i * 0.4), 
                        opacity: 0 
                      }}
                      transition={{ 
                        repeat: Infinity, 
                        duration: 3 + i, 
                        delay: i * 0.8,
                        ease: "easeOut"
                      }}
                    />
                  ))}
                </div>
              );
            })}
          </div>

          {/* Roaming Buddes (Visual avatar pins) */}
          {buddies.map((b) => (
            <motion.div
              key={`buddy-${b.id}`}
              style={{ left: `${b.x}%`, top: `${b.y}%` }}
              className="absolute pointer-events-none z-10 -ml-3 -mt-3 select-none"
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 1.2 + b.id * 0.2, ease: "easeInOut" }}
            >
              <div className="flex flex-col items-center">
                {/* Bubble conversation sometimes */}
                {b.id === 1 && (
                  <div className="bg-slate-900 border border-slate-950 text-white rounded-lg px-2 py-0.5 text-[7px] font-bold whitespace-nowrap mb-1 shadow-sm leading-none">
                    有人去老陈家不？🍢
                  </div>
                )}
                {b.id === 2 && Math.random() < 0.25 && (
                  <div className="bg-emerald-500 border border-slate-950 text-white rounded-lg px-2 py-0.5 text-[7px] font-bold whitespace-nowrap mb-1 shadow-sm leading-none">
                    拼桌真心话！👀
                  </div>
                )}
                <div className="w-6 h-6 bg-yellow-300 border-2 border-slate-950 rounded-full flex items-center justify-center text-xs shadow-md">
                  {b.avatar}
                </div>
                <div className="w-1.5 h-1.5 bg-slate-950 rounded-full mt-0.5 opacity-30"></div>
              </div>
            </motion.div>
          ))}

          {/* Restaurant interactive markers */}
          {restaurants.map((rest) => {
            const isSelected = selectedRestaurant?.id === rest.id;
            const isHovered = hoveredRestaurantId === rest.id;
            const hasGathering = rest.gatherings.filter(g => g.status === 'gathering').length > 0;

            return (
              <div
                key={rest.id}
                style={{ left: `${rest.x}%`, top: `${rest.y}%` }}
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
              >
                <div className="relative">
                  
                  {/* Active gathering group signal halo */}
                  {hasGathering && (
                    <span className="absolute -inset-1.5 rounded-full border border-orange-500 animate-ping opacity-60 pointer-events-none" />
                  )}

                  <button
                    onClick={() => onSelectRestaurant(rest)}
                    className={`map-marker-btn w-12 h-12 rounded-full border-2 border-slate-950 flex flex-col items-center justify-center transition-all cursor-pointer relative ${
                      isSelected 
                        ? 'bg-red-400 scale-110 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] z-30' 
                        : isHovered
                          ? 'bg-yellow-100 scale-105 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] z-20'
                          : 'bg-white shadow-[2px_2px_0px_0px_rgba(15,23,42,0.4)] hover:scale-105'
                    }`}
                    onMouseEnter={() => setHoveredRestaurantId(rest.id)}
                    onMouseLeave={() => setHoveredRestaurantId(null)}
                  >
                    {/* Category flat icon */}
                    <span className="text-xl leading-none mt-0.5">
                      {getCategoryIcon(rest.category)}
                    </span>

                    {/* Visited Indicator Pin mark */}
                    {rest.status === 'visited' && (
                      <div className="absolute -top-1.5 -right-1 box-content w-4 h-4 rounded-full bg-emerald-500 border-2 border-slate-950 flex items-center justify-center text-[8px] font-black text-white" title="已探店">
                        ✓
                      </div>
                    )}
                    {rest.status === 'want_to_go' && (
                      <div className="absolute -top-1.5 -right-1 box-content w-4 h-4 rounded-full bg-orange-400 border-2 border-slate-950 flex items-center justify-center text-[7px] font-black text-white" title="想去种草">
                        ⭐
                      </div>
                    )}

                    {/* Active gatherings count badge */}
                    {hasGathering && (
                      <div className="absolute -bottom-1 -left-1 px-1 py-0.5 rounded-xs bg-orange-500 border border-slate-950 text-[6px] font-black text-white leading-none">
                        PRO组局
                      </div>
                    )}
                  </button>

                  {/* Bubble popover details for hovered markers */}
                  <AnimatePresence>
                    {(isHovered || isSelected) && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute bottom-14 left-1/2 transform -translate-x-1/2 w-48 bg-slate-950 text-white rounded-xl border-2 border-slate-950 p-2.5 shadow-lg pointer-events-none z-30 font-sans text-xs"
                      >
                        <div className="flex justify-between items-start">
                          <span className={`px-1.5 py-0.5 text-[8px] font-black rounded-sm border ${getCategoryBadgeClass(rest.category)}`}>
                            {rest.category}
                          </span>
                          <span className="text-[10px] text-yellow-400 font-bold font-mono">
                            🔥 {rest.heatIndex}
                          </span>
                        </div>
                        <h4 className="font-bold text-xxs leading-snug line-clamp-1 mt-1 text-yellow-200">
                          {rest.name}
                        </h4>
                        <p className="text-[9px] text-slate-300 mt-0.5 leading-snug line-clamp-2">
                          {rest.descr}
                        </p>
                        <div className="flex justify-between items-center text-[8px] text-slate-400 mt-2 border-t border-white/10 pt-1">
                          <span>💰 人均 ¥{rest.averageCost}</span>
                          <span>📿 {rest.reviews.length}评价</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
