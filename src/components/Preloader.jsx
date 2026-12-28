import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BUSINESS_CONFIG } from "../config/business";

const STRIPES = ["#FFF0F2", "#FFE3E7", "#FFFDF9", "#FDE8ED", "#FFF5F7"];

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setDone(true);
            onComplete?.();
          }, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 28);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{
            y: "-100%",
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
        >
          {/* Vertical Pastel Stripes */}
          <div className="absolute inset-0 grid grid-cols-5">
            {STRIPES.map((bg, i) => (
              <div
                key={i}
                style={{ backgroundColor: bg }}
                className="h-full w-full"
              />
            ))}
          </div>

          {/* Center Logo + Progress */}
          <div className="relative z-10 flex flex-col items-center gap-6">
            <div className="w-24 h-24 rounded-full border-2 border-brand-deep/40 bg-white/80 backdrop-blur flex items-center justify-center shadow-lg">
              <span className="font-serif text-3xl font-bold text-brand-deep">
                HC
              </span>
            </div>
            <p className="font-serif text-xs uppercase tracking-[0.25em] text-brand-dark/70">
              {BUSINESS_CONFIG.name}
            </p>
            <div className="relative w-20 h-20 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="#FFE3E7"
                  strokeWidth="3"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="#D44365"
                  strokeWidth="3"
                  strokeDasharray={213.6}
                  strokeDashoffset={213.6 - (213.6 * count) / 100}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute font-serif text-xl font-bold text-brand-dark">
                {count}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
