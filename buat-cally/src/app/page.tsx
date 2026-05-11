"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function Home() {
  const [step, setStep] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  const moveNoButton = () => {
    const maxMove = windowSize.width < 600 ? 100 : 250;
    const x = Math.random() * maxMove * (Math.random() > 0.5 ? 1 : -1);
    const y = Math.random() * maxMove * (Math.random() > 0.5 ? 1 : -1);
    setNoPosition({ x, y });
  };

  const handleYes = () => {
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.6 },
      colors: ["#ff0000", "#ff69b4", "#ffffff"],
    });
    setStep(4);
  };

  // Variabel untuk animasi typing
  const sentence = "Hey, Cally.";

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, // Kecepatan ketikan tiap huruf
        delayChildren: 0.5,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, display: "none" },
    visible: {
      opacity: 1,
      display: "inline-block"
    },
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4 overflow-hidden font-sans relative">
      {/* Secret message for the tech-savvy */}
      <div style={{ display: "none" }}>
        Hey Cally, no peeking at the inspect element! Just focus on the question ;)
      </div>

      <AnimatePresence mode="wait">
        {/* FASE 0: THE ENTRANCE (With Typing Effect) */}
        {step === 0 && (
          <motion.div
            key="step0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center"
          >
            <motion.h1
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="text-4xl md:text-6xl font-bold mb-6 text-pink-400"
            >
              {sentence.split("").map((char, index) => (
                <motion.span key={index} variants={letterVariants}>
                  {/* Kalau char adalah spasi, ganti jadi non-breaking space biar lebarnya muncul */}
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
              {/* Animasi kursor berkedip ala terminal */}
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="inline-block w-1 h-10 md:h-14 bg-pink-400 ml-1"
              />
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }} // Muncul setelah typing selesai
              className="text-lg text-slate-300 mb-8"
            >
              I've been keeping this for a while... ready?
            </motion.p>

            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2.5 }}
              onClick={() => setStep(1)}
              className="px-6 py-3 bg-white text-slate-900 rounded-full font-semibold hover:bg-pink-100 transition-colors shadow-[0_0_20px_rgba(244,114,182,0.3)]"
            >
              Unlock the Memory
            </motion.button>
          </motion.div>
        )}

        {/* FASE 1: THE STORY / TIMELINE DENGAN POLAROID */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, x: -100 }}
            className="max-w-2xl text-center space-y-6"
          >
            <h2 className="text-3xl font-bold text-pink-400">Our Journey</h2>
            <div className="p-6 bg-slate-900 rounded-2xl border border-slate-800 shadow-xl">
              <p className="text-slate-300 leading-relaxed text-lg">
                Since day one, every chat and moment with you has just felt different.
                I love how we can literally vibe about anything from the deep stuff to the most random things ever
              </p>

              <div className="flex flex-wrap justify-center gap-4 mt-8 items-center">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 0 }}
                  className="bg-white p-2 pb-6 rounded shadow-lg transform -rotate-6 w-40"
                >
                  <img src="/foto1.jpeg" alt="Us" className="w-full h-auto rounded-sm" />
                  <p className="text-slate-900 text-xs text-center mt-2 font-mono font-bold">Cute</p>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.1, rotate: 0 }}
                  className="bg-white p-2 pb-6 rounded shadow-lg transform rotate-3 w-40 mt-4 md:mt-0"
                >
                  <img src="/foto2.jpeg" alt="Us" className="w-full h-auto rounded-sm" />
                  <p className="text-slate-900 text-xs text-center mt-2 font-mono font-bold">Stunning</p>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.1, rotate: 0 }}
                  className="bg-white p-2 pb-6 rounded shadow-lg transform -rotate-2 w-40"
                >
                  <img src="/foto3.jpeg" alt="Us" className="w-full h-auto rounded-sm" />
                  <p className="text-slate-900 text-xs text-center mt-2 font-mono font-bold">Wholesome</p>
                </motion.div>
              </div>

              <p className="mt-8 text-center text-sm italic text-pink-300/80 animate-pulse">
                More to come?
              </p>
            </div>
            <button
              onClick={() => setStep(2)}
              className="mt-8 px-6 py-3 bg-pink-500 text-white rounded-full font-semibold hover:bg-pink-600 transition-all"
            >
              Next &rarr;
            </button>
          </motion.div>
        )}

        {/* FASE 2: WHY HER */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="max-w-2xl text-center space-y-6"
          >
            <h2 className="text-3xl font-bold text-pink-400">Why You?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left mt-6">
              <div className="p-4 bg-slate-900 rounded-xl border border-pink-500/30">
                ✨ The way you see the world always amazes me
              </div>
              <div className="p-4 bg-slate-900 rounded-xl border border-pink-500/30">
                😊 Your laugh that never fails to make me smile
              </div>
              <div className="p-4 bg-slate-900 rounded-xl border border-pink-500/30">
                🤝 The comfort I feel whenever I'm around you
              </div>
              <div className="p-4 bg-slate-900 rounded-xl border border-pink-500/30">
                🚀 How you're always there to support whatever I do
              </div>
            </div>
            <button
              onClick={() => setStep(3)}
              className="mt-8 px-6 py-3 bg-pink-500 text-white rounded-full font-semibold hover:bg-pink-600 transition-all"
            >
              And because of that...
            </button>
          </motion.div>
        )}

        {/* FASE 3: THE ULTIMATE QUESTION */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center relative w-full max-w-md mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-10">
              Cally, will you be my <span className="text-pink-400">girlfriend?</span>
            </h1>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-8 h-40">
              <button
                onClick={handleYes}
                className="px-10 py-4 text-xl bg-pink-500 text-white rounded-full font-bold hover:bg-pink-400 hover:scale-110 transition-all shadow-[0_0_30px_rgba(236,72,153,0.5)] z-10"
              >
                YES!
              </button>

              <motion.button
                animate={{ x: noPosition.x, y: noPosition.y }}
                onHoverStart={moveNoButton}
                onClick={moveNoButton}
                className="px-10 py-4 text-xl bg-slate-800 text-slate-400 rounded-full font-bold absolute sm:static"
                style={{ position: noPosition.x !== 0 ? "absolute" : "relative" }}
              >
                No
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* FASE 4: SUCCESS */}
        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold text-pink-400 mb-6">
              Yay! Best decision ever ❤️
            </h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Personal Note Footer */}
      <footer className="absolute bottom-8 w-full text-center">
        <p className="font-[family-name:var(--font-cormorant)] text-[13px] tracking-[0.15em] text-white/25 uppercase">
          Made with ❤️ by James — June 6, 2026
        </p>
      </footer>
    </main>
  );
}