"use client";

import { motion } from "framer-motion";

type EnvelopeProps = {
  next: () => void;
};

export default function Envelope({ next }: EnvelopeProps) {
  return (
    <section className="min-h-screen flex items-center justify-center bg-pink-100 px-6">
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="text-center"
      >
        <div className="w-72 h-44 bg-pink-500 rounded-xl shadow-2xl flex items-center justify-center">
          <span className="text-white text-6xl">💌</span>
        </div>

        <button
          onClick={next}
          className="mt-10 rounded-full bg-pink-500 px-8 py-4 text-white font-semibold shadow-xl hover:bg-pink-600 transition"
        >
          Open Letter 💌
        </button>
      </motion.div>
    </section>
  );
}