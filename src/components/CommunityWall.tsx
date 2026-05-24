import React from 'react';
import { motion } from 'motion/react';
import { Restaurant, ActivityLog } from '../types';
import { Flame, Star, MessageSquare, Compass, ShieldAlert, Award, Sparkles, TrendingUp } from 'lucide-react';

interface CommunityWallProps {
  restaurants: Restaurant[];
  logs: ActivityLog[];
  onSelectRestaurant: (restaurant: Restaurant) => void;
}

export default function CommunityWall({ restaurants, logs, onSelectRestaurant }: CommunityWallProps) {
  // Sort restaurants by heat index for leader board
  const hotLeaderboard = [...restaurants]
    .sort((a, b) => b.heatIndex - a.heatIndex)
    .slice(0, 5);

  const getLogTypeEmoji = (type: ActivityLog['type']) => {
    switch (type) {
      case 'payment': return '💰';
      case 'review': return '💬';
      case 'create_gathering': return '🚀';
      case 'join_gathering': return '👥';
      case 'visit': return '✓';
      default: return '📍';
    }
  };

  const getLogColorClass = (type: ActivityLog['type']) => {
    switch (type) {
      case 'payment': return 'bg-emerald-50 border-emerald-300 text-emerald-800';
      case 'review': return 'bg-slate-50 border-slate-350 text-slate-800';
      case 'create_gathering': return 'bg-amber-50 border-amber-300 text-amber-800';
      case 'join_gathering': return 'bg-blue-50 border-blue-300 text-blue-800';
      case 'visit': return 'bg-teal-50 border-teal-300 text-teal-800';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
      
      {/* Column 1: Live Interactive Stream (2 columns width on md) */}
      <div className="md:col-span-2 bg-[#FAF9F5] border-4 border-slate-950 rounded-3xl p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between pb-3.5 border-b-2 border-slate-900 mb-4">
            <h3 className="text-sm sm:text-base font-black text-slate-900 flex items-center">
              <Sparkles size={16} className="text-yellow-500 mr-1 shrink-0" />
              <span>实时饕餮广播电台 (社区搭子播报)</span>
            </h3>
            <span className="bg-red-400 text-slate-950 text-[9px] font-black px-1.5 rounded-sm tracking-widest border border-slate-950 animate-pulse">
              ● 极速广播中
            </span>
          </div>

          {/* Activity Log Stream */}
          <div className="space-y-3.5 max-h-[290px] overflow-y-auto pr-1">
            {logs.map((log) => (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className={`p-3 border-2 rounded-2xl flex items-start space-x-3 transition-shadow shadow-xs hover:shadow-md ${getLogColorClass(log.type)}`}
              >
                {/* Emoji status type */}
                <div className="w-8 h-8 rounded-full bg-white border border-slate-900 flex items-center justify-center text-base shrink-0">
                  {getLogTypeEmoji(log.type)}
                </div>

                <div className="flex-1 text-left">
                  <div className="flex justify-between items-baseline">
                    <span className="text-xs font-black text-slate-900">{log.userName}</span>
                    <span className="text-[9px] text-slate-400 font-mono">{log.time}</span>
                  </div>
                  <p className="text-[11px] text-slate-700 leading-normal mt-0.5">
                    {log.detail}
                  </p>
                  
                  {log.restaurantName && (
                    <button
                      onClick={() => {
                        const target = restaurants.find(r => r.name === log.restaurantName);
                        if (target) onSelectRestaurant(target);
                      }}
                      className="text-[9px] font-extrabold text-slate-900 underline mt-1 block hover:opacity-85"
                    >
                      🗺️ 闪击追踪摊位: {log.restaurantName} (查看详情)
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Footer info banner */}
        <p className="text-[9px] text-slate-400 mt-4 pt-3 border-t border-dashed border-slate-200">
          * 以上播报数据由微信小程序即时API授权透传，已隐去敏感手机号码
        </p>
      </div>

      {/* Column 2: Hot heat index leaderboard ranking (1 column space) */}
      <div className="bg-white border-4 border-slate-950 rounded-3xl p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
        <div className="flex items-center justify-between pb-3.5 border-b-2 border-slate-900 mb-4">
          <h3 className="text-sm sm:text-base font-black text-slate-900 flex items-center">
            <TrendingUp size={16} className="text-red-500 mr-1 shrink-0" />
            <span>实时美味热度榜 (Top 5)</span>
          </h3>
          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest font-mono">Heat</span>
        </div>

        {/* Leaderboard Entries */}
        <div className="space-y-3">
          {hotLeaderboard.map((rest, rank) => (
            <div 
              key={rest.id}
              onClick={() => onSelectRestaurant(rest)}
              className="group p-3 border-2 border-slate-950 rounded-2xl flex items-center justify-between cursor-pointer hover:bg-yellow-50/50 shadow-xs active:translate-x-0.5 active:translate-y-0.5 transition-all"
            >
              <div className="flex items-center space-x-2.5">
                {/* Ranking Medals/Numbers */}
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center border border-slate-950 font-mono text-xs font-black ${
                  rank === 0 ? 'bg-yellow-400 text-slate-950' :
                  rank === 1 ? 'bg-slate-200 text-slate-800' :
                  rank === 2 ? 'bg-orange-300 text-orange-950' : 'bg-slate-100 text-slate-500'
                }`}>
                  {rank + 1}
                </div>

                <div className="text-left">
                  <h4 className="text-xs font-black text-slate-900 group-hover:underline line-clamp-1">
                    {rest.name}
                  </h4>
                  <span className="text-[8px] text-slate-400 font-mono uppercase font-bold tracking-tight">
                    {rest.category} · 人均¥{rest.averageCost}
                  </span>
                </div>
              </div>

              {/* Fire Flame Index count */}
              <div className="flex items-center space-x-0.5 font-mono text-xs font-extrabold text-red-500 bg-red-50 px-1.5 py-0.5 rounded-md border border-red-100">
                <Flame size={12} className="fill-red-500 mr-0.5" />
                <span>{rest.heatIndex}</span>
              </div>
            </div>
          ))}
        </div>
        
        {/* Highlight daily #1 spot button */}
        <button
          onClick={() => onSelectRestaurant(hotLeaderboard[0])}
          className="w-full mt-4 py-2 bg-slate-900 hover:bg-slate-800 text-white border-2 border-slate-950 rounded-xl text-xs font-black tracking-tight cursor-pointer shadow-[2px_2px_0px_0px_rgba(250,204,21,1)]"
        >
          👑 闪击定位今日霸榜神店
        </button>
      </div>

    </div>
  );
}
