import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gathering } from '../types';
import { Smartphone, Check, ShieldAlert, Sparkles, MessageSquare, Share2, Users, X, QrCode } from 'lucide-react';

interface WeChatMockupProps {
  gathering: Gathering | null;
  onClose: () => void;
  onPaymentSuccess: (userName: string, userAvatar: string) => void;
}

export default function WeChatMockup({ gathering, onClose, onPaymentSuccess }: WeChatMockupProps) {
  const [step, setStep] = useState<'info' | 'paying' | 'success'>('info');
  const [userName, setUserName] = useState('');
  const [role, setRole] = useState('干饭巨无霸');
  const [passcode, setPasscode] = useState<string[]>([]);
  const [showKeypad, setShowKeypad] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!gathering) return null;

  const handleNextToPay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim()) return;
    setStep('paying');
    setShowKeypad(true);
  };

  const handleKeypadPress = (num: string) => {
    if (passcode.length < 6) {
      const next = [...passcode, num];
      setPasscode(next);
      if (next.length === 6) {
        // Trigger simulated process
        setIsProcessing(true);
        setTimeout(() => {
          setIsProcessing(false);
          setStep('success');
          onPaymentSuccess(userName, `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(userName)}`);
        }, 1500);
      }
    }
  };

  const handleBackspace = () => {
    setPasscode(passcode.slice(0, -1));
  };

  const roles = [
    '干饭巨无霸 🥢',
    '社交气氛组 📣',
    '冷场拯救者 🧊',
    '纯吃不排雷 💣',
    '拍照验毒大师 📸',
    '酒局扛把子 🍺'
  ];

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
      {/* Phone container mockup */}
      <motion.div 
        initial={{ scale: 0.95, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 20, opacity: 0 }}
        className="relative bg-[#1A1C1E] rounded-[42px] p-3 shadow-2xl border-4 border-slate-700 w-full max-w-[370px] overflow-hidden"
      >
        {/* Telephone Speaker & Camera Notch */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-[#1A1C1E] rounded-b-2xl z-30 flex items-center justify-center">
          <div className="w-12 h-1 bg-slate-600 rounded-full mb-1"></div>
          <div className="absolute right-4 w-2 h-2 bg-slate-800 rounded-full mb-1"></div>
        </div>

        {/* Outer Phone Screen Window */}
        <div className="bg-[#f2f2f2] rounded-[34px] overflow-hidden min-h-[620px] flex flex-col font-sans text-slate-900">
          
          {/* Mini-program Status bar */}
          <div className="bg-[#101010] text-white px-6 pt-6 pb-2 flex justify-between items-center text-xs">
            <span className="font-semibold text-[11px]">14:52 🕛</span>
            <div className="flex items-center space-x-1">
              <span className="text-[9px] scale-90 border border-emerald-500 text-emerald-500 rounded px-0.5">5G</span>
              <div className="w-5 h-2.5 border border-white/40 rounded-sm p-0.5 flex">
                <div className="bg-emerald-500 h-full w-[85%] rounded-[1px]"></div>
              </div>
            </div>
          </div>

          {/* WeChat Mini Program Nav Bar */}
          <div className="bg-[#101010] text-white px-4 py-3 flex items-center justify-between border-b border-white/5">
            <div className="flex items-center space-x-2">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center"
              >
                <QrCode size={11} className="text-white" />
              </motion.div>
              <div className="text-left leading-tight">
                <p className="text-xs font-bold leading-none">烟火食光聚·极速报</p>
                <span className="text-[9px] text-[#A0A0A0]">微信官方小程序极速验证</span>
              </div>
            </div>
            {/* Pill menu for closing */}
            <div className="flex items-center space-x-2 bg-black/40 border border-white/10 rounded-full py-1 px-2.5">
              <span className="w-1.5 h-1.5 bg-white/70 rounded-full"></span>
              <span className="w-1 h-1 bg-white/70 rounded-full"></span>
              <button onClick={onClose} className="hover:opacity-70 transition-opacity">
                <X size={12} className="text-white" />
              </button>
            </div>
          </div>

          {/* WeChat Container Body */}
          <div className="flex-1 overflow-y-auto flex flex-col justify-between">
            
            {/* Step 1: Fill Up Boarding Details */}
            {step === 'info' && (
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  {/* Gathering Card Info in Mini program */}
                  <div className="bg-emerald-50/50 border border-emerald-500/20 rounded-2xl p-3 mb-4 space-y-2">
                    <span className="inline-block bg-emerald-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-sm">
                      搭子拼单局
                    </span>
                    <h3 className="text-sm font-bold text-slate-800 line-clamp-1">
                      {gathering.title}
                    </h3>
                    <div className="flex justify-between items-center text-xs text-slate-600">
                      <span>主理: {gathering.hostName}</span>
                      <span className="text-emerald-600 font-bold">已预收: ¥{gathering.prePayAmount}</span>
                    </div>
                  </div>

                  <form onSubmit={handleNextToPay} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        🔑 阁下怎么称呼 (匿名或网名)
                      </label>
                      <input 
                        type="text" 
                        required
                        value={userName}
                        maxLength={10}
                        onChange={(e) => setUserName(e.target.value)}
                        placeholder="例：纯爱战士、爆炒土豆丝" 
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        🎭 选择您的「饭桌特殊属性」
                      </label>
                      <div className="grid grid-cols-2 gap-1.5">
                        {roles.map((r) => (
                          <button
                            type="button"
                            key={r}
                            onClick={() => setRole(r)}
                            className={`py-1.5 px-2 text-[11px] rounded-xl border text-center transition-all ${
                              role === r 
                                ? 'bg-emerald-500 border-emerald-500 text-white font-bold shadow-xs' 
                                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            {r}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white rounded-xl p-3 border border-slate-200 space-y-1.5 text-[10px] text-slate-500">
                      <p className="font-bold text-slate-700 flex items-center">
                        <ShieldAlert size={12} className="text-amber-500 mr-1 shrink-0" /> AA费用保障原则
                      </p>
                      <p>
                        本次预收款 ¥{gathering.prePayAmount} 将由小程序存入主理人活动池。如临期4小时内退出或爽约，该费用将划为现场参与成员酒水福利！
                      </p>
                    </div>
                  </form>
                </div>

                <div className="pt-4">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={handleNextToPay}
                    disabled={!userName.trim()}
                    className={`w-full py-3 rounded-2xl text-xs font-bold flex items-center justify-center space-x-1.5 shadow-sm transition-all ${
                      userName.trim() 
                        ? 'bg-emerald-500 text-white hover:bg-emerald-600' 
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    <span>去微信一键预付 ¥{gathering.prePayAmount}</span>
                  </motion.button>
                  <p className="text-center text-[9px] text-slate-400 mt-2">
                    微信支付提供AA安全盾保障
                  </p>
                </div>
              </div>
            )}

            {/* Step 2: Simulated WeChat Pay Sheet */}
            {step === 'paying' && (
              <div className="relative flex-1 flex flex-col justify-end bg-slate-900/10">
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <span className="text-xs text-slate-500">交易接收端：烟火食局主理人钱包</span>
                  <p className="text-3xl font-black text-slate-900 mt-2">¥{gathering.prePayAmount.toFixed(2)}</p>
                  <div className="mt-4 flex items-center space-x-1 text-xs text-slate-500">
                    <Check size={12} className="text-emerald-500" />
                    <span>微信小程序免密认证</span>
                  </div>
                </div>

                {/* WeChat Bottom Sheet Pay */}
                <AnimatePresence>
                  {showKeypad && (
                    <motion.div 
                      initial={{ y: 260 }}
                      animate={{ y: 0 }}
                      exit={{ y: 260 }}
                      className="bg-white rounded-t-[28px] border-t border-slate-100 shadow-2xl p-5 space-y-4"
                    >
                      <div className="flex justify-between items-center text-xs">
                        <button onClick={() => setStep('info')} className="text-slate-400 font-bold">取消</button>
                        <span className="font-bold text-slate-800">请输入微信支付密码</span>
                        <span className="w-6"></span>
                      </div>

                      {/* Six Digits Password Display */}
                      <div className="flex justify-center space-x-2.5">
                        {[0, 1, 2, 3, 4, 5].map((idx) => (
                          <div 
                            key={idx} 
                            className="w-8 h-8 rounded-lg border border-slate-300 flex items-center justify-center bg-slate-50"
                          >
                            {passcode[idx] && (
                              <div className="w-2.5 h-2.5 bg-black rounded-full"></div>
                            )}
                          </div>
                        ))}
                      </div>

                      {isProcessing ? (
                        <div className="py-6 flex flex-col items-center justify-center space-y-2">
                          <motion.div 
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                            className="w-6 h-6 border-2 border-emerald-500 border-t-transparent rounded-full"
                          />
                          <span className="text-xs text-slate-500">正在支付，请勿离开...</span>
                        </div>
                      ) : (
                        /* Flat Dialpad Keypad */
                        <div className="grid grid-cols-3 gap-2 text-center text-sm font-bold text-slate-700">
                          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((v) => (
                            <button 
                              key={v}
                              onClick={() => handleKeypadPress(v)}
                              className="py-2.5 bg-slate-50 hover:bg-slate-150 rounded-lg active:scale-95 transition-transform"
                            >
                              {v}
                            </button>
                          ))}
                          <div className="py-2.5 bg-slate-100/40 text-transparent">.</div>
                          <button 
                            onClick={() => handleKeypadPress('0')}
                            className="py-2.5 bg-slate-50 hover:bg-slate-150 rounded-lg active:scale-95 transition-transform"
                          >
                            0
                          </button>
                          <button 
                            onClick={handleBackspace}
                            className="py-2.5 bg-slate-50 hover:bg-slate-150 rounded-lg active:scale-95 transition-transform font-bold text-slate-600"
                          >
                            ⌫
                          </button>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Step 3: Payment Success Receipt Ticket */}
            {step === 'success' && (
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div className="text-center space-y-4 pt-6">
                  <motion.div 
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-14 h-14 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-md"
                  >
                    <Check size={28} strokeWidth={3} />
                  </motion.div>
                  
                  <div>
                    <h4 className="text-base font-black text-slate-800">支付并报名成功！</h4>
                    <p className="text-xs text-emerald-600 font-bold mt-1">
                      您已是「{gathering.restaurantName}」食光的 #{gathering.currentPeople + 1} 位搭子
                    </p>
                  </div>

                  {/* Virtual Ticket */}
                  <div className="bg-white border-2 border-dashed border-emerald-500/30 rounded-2xl p-4 text-left space-y-2 relative overflow-hidden shadow-xs">
                    {/* Decorative side ticket notches */}
                    <div className="absolute top-1/2 -left-2 w-4 h-4 rounded-full bg-[#f2f2f2] border-r border-dashed border-emerald-500/30 transform -translate-y-1/2"></div>
                    <div className="absolute top-1/2 -right-2 w-4 h-4 rounded-full bg-[#f2f2f2] border-l border-dashed border-emerald-500/30 transform -translate-y-1/2"></div>
                    
                    <div className="border-b border-dashed border-slate-100 pb-2">
                      <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">烟火局出票凭证</span>
                      <h5 className="text-xs font-black text-slate-800 line-clamp-1 mt-0.5">{gathering.title}</h5>
                    </div>

                    <div className="grid grid-cols-2 gap-y-1.5 text-[11px] text-slate-500 pt-1">
                      <div>
                        <span className="block text-[9px] text-slate-400 font-bold">AA预付款</span>
                        <span className="font-extrabold text-slate-800">¥{gathering.prePayAmount}.00 (已付)</span>
                      </div>
                      <div>
                        <span className="block text-[9px] text-slate-400 font-bold">饭局搭子属性</span>
                        <span className="font-extrabold text-[#d97706]">{role}</span>
                      </div>
                      <div>
                        <span className="block text-[9px] text-slate-400 font-bold">聚餐时间</span>
                        <span className="font-semibold text-slate-700">{gathering.time}</span>
                      </div>
                      <div>
                        <span className="block text-[9px] text-slate-400 font-bold">签到码</span>
                        <span className="font-mono text-emerald-600 font-bold block pt-0.5">YHY-{Math.floor(1000 + Math.random() * 9000)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-3 border border-slate-200 flex items-center justify-between text-left">
                    <div>
                      <h5 className="text-[11px] font-bold text-slate-800">🎉 “搭子开饭”专属微信群已开通</h5>
                      <p className="text-[9px] text-slate-400 mt-0.5">群内支持账目公示、实时认领与吐槽</p>
                    </div>
                    <div className="w-10 h-10 bg-slate-50 border border-slate-300 rounded flex items-center justify-center cursor-pointer hover:bg-slate-100">
                      <QrCode size={24} className="text-slate-800" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-4">
                  <button 
                    onClick={() => {
                      onClose();
                    }}
                    className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-1.5"
                  >
                    <MessageSquare size={13} />
                    <span>查看饭局群聊 / 发言</span>
                  </button>

                  <button 
                    onClick={() => {
                      alert("小程序卡片已复制到剪切板，可发给其他微信搭子！");
                    }}
                    className="w-full py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-xl text-xs flex items-center justify-center space-x-1"
                  >
                    <Share2 size={12} />
                    <span>转发小程序推荐给微信群</span>
                  </button>
                </div>
              </div>
            )}
            
          </div>

          {/* Home indicator bar (iPhone screen notch bottom) */}
          <div className="h-6 flex items-center justify-center pb-2">
            <div className="w-28 h-1 bg-slate-800/40 rounded-full"></div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
