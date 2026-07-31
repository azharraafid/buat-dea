"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type LoveCounterProps = {
  next: () => void;
};

export default function LoveCounter({ next }: LoveCounterProps) {
  const startDate = new Date("2024-09-19T00:00:00");
  const [days, setDays] = useState(0);

  useEffect(() => {
    const updateCounter = () => {
      const now = new Date();
      const diff = now.getTime() - startDate.getTime();
      setDays(Math.floor(diff / (1000 * 60 * 60 * 24)));
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen bg-gradient-to-b from-pink-50 to-rose-100 py-24 px-6 flex items-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-2xl text-center"
      >
        <p className="text-5xl">❤️</p>

        <h2 className="mt-4 text-3xl sm:text-5xl font-bold text-pink-600">
          We've Been Together
        </h2>

        <h1 className="mt-8 text-6xl sm:text-8xl font-extrabold text-pink-500">
          {days}
        </h1>

        <p className="mt-3 text-lg sm:text-2xl text-gray-600">
          gak kerasa ya dari awal kita mulai
        </p>

        <div className="mt-8 border-t pt-6">
          <p className="italic text-gray-500">
            "and setiap hari aku selalu mencintai kamu."
          </p>
        </div>

        <button
          onClick={next}
          className="mt-10 rounded-full bg-pink-500 px-8 py-4 font-semibold text-white shadow-xl transition hover:bg-pink-600"
        >
          Final Surprise 🎁
        </button>
      </motion.div>
    </section>
  );
}