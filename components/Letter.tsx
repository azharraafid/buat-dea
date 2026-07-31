"use client";

import { motion } from "framer-motion";

type LetterProps = {
  next: () => void;
};

export default function Letter({ next }: LetterProps) {
  return (
    <section className="min-h-screen flex items-center justify-center bg-pink-50 px-6">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl rounded-3xl bg-white/80 p-10 shadow-2xl backdrop-blur-xl"
      >
        <h2 className="mb-6 text-4xl font-bold text-pink-500">
          💌 A Letter For You
        </h2>

        <p className="text-lg leading-9 text-gray-700">
          Hi sayangkuuu ❤️
          <br />
          <br />
          Happy Girlfriend Day yaa cantikk.
          <br />
          <br />
         hari ini aku ingin meluangkan waktu sejenak untuk berterima kasih atas kehadiranmu di hidupku.terima kasih telah menjadi rumah tempatku pulang, mendengar keluh kesahku tanpa menghakimi, dan selalu memelukku dengan sabar di hari-hari yang berat.kamu bukan cuma pacar, tapi juga support system terbaik yang pernah aku miliki.aku berharap kita bisa terus saling menggenggam, bertumbuh bersama, dan melewati banyak hari esok dengan tawa yang sama
          <br />
          <br />
          I love you, today, tomorrow, and every day after that. ❤️❤️❤️❤️❤️❤️❤️❤️
        </p>

        <div className="mt-10 text-center">
          <button
            onClick={next}
            className="rounded-full bg-pink-500 px-8 py-4 text-white font-semibold shadow-xl transition hover:bg-pink-600"
          >
            Read Our Memories 📸
          </button>
        </div>
      </motion.div>
    </section>
  );
}