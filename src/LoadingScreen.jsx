import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * LoadingScreen
 * Elegant 2-3s preloader:
 * - VS logo with neon pulse
 * - Circular spinner
 * - "Initializing AI Portfolio..."
 * - Smooth fade out transition into portfolio
 */
export default function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((old) => {
        if (old >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onFinish();
          }, 350);
          return 100;
        }
        return old + Math.floor(Math.random() * 15 + 10);
      });
    }, 180);

    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
      className="fixed inset-0 z-[200] bg-[#050816] flex flex-col items-center justify-center select-none"
    >
      {/* Background radial glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-indigo-600/20 via-purple-600/20 to-cyan-500/10 blur-[120px] pointer-events-none" />

      <div className="relative flex flex-col items-center">
        {/* Animated Circular Loader around VS Logo */}
        <div className="relative w-24 h-24 flex items-center justify-center mb-8">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            {/* Track */}
            <circle
              cx="50"
              cy="50"
              r="44"
              className="stroke-white/10"
              strokeWidth="4"
              fill="transparent"
            />
            {/* Animated Ring */}
            <circle
              cx="50"
              cy="50"
              r="44"
              stroke="url(#loaderGradient)"
              strokeWidth="4"
              strokeDasharray="276"
              strokeDashoffset={276 - (276 * Math.min(progress, 100)) / 100}
              strokeLinecap="round"
              fill="transparent"
              className="transition-all duration-200 ease-out"
            />
            <defs>
              <linearGradient id="loaderGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#5B8CFF" />
                <stop offset="50%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
            </defs>
          </svg>

          {/* VS Center Logo */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-black tracking-wider bg-gradient-to-br from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent">
              VS
            </span>
          </div>
        </div>

        {/* Text */}
        <div className="text-center">
          <h2 className="text-white text-base font-semibold tracking-wide mb-1.5 flex items-center gap-2 justify-center">
            <span>Vinod Sutar</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 font-mono">
              AI & DS
            </span>
          </h2>
          <p className="text-slate-400 text-xs font-mono tracking-widest uppercase animate-pulse">
            Initializing AI Portfolio... {Math.min(progress, 100)}%
          </p>
        </div>
      </div>
    </motion.div>
  );
}
