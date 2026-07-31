"use client";

import { motion } from "framer-motion";

type TimelineProps = {
  next: () => void;
};

const timeline = [
  {
    date: "19 September 2024",
    title: "baru mulai niehh ❤️",
    desc: "Hari dimana cerita kita benar-benar dimulai.",
  },
  {
    date: "Our First Date",
    title: "kenangan yang gabakalan ak lupainn 🌸",
    desc: "Hari yang selalu ingin aku ulang lagi.",
  },
  {
    date: "Today",
    title: "hari dimana aku gabakal nyerahh 💖",
    desc: "Dan aku akan terus memilih kamu setiap hari.",
  },
];

export default function Timeline({ next }: TimelineProps) {
  return (
    <section className="min-h-screen bg-white py-24 px-6 flex items-center">
      <div className="max-w-4xl mx-auto w-full">

        <h2 className="text-5xl font-bold text-center text-pink-600 mb-20">
          Our Journey ❤️
        </h2>

        <div className="relative border-l-4 border-pink-300 ml-6">

          {timeline.map((item, index) => (
            <motion.div
              key={index}
              className="mb-16 ml-8"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
            >
              <div className="absolute -left-5 w-8 h-8 bg-pink-500 rounded-full border-4 border-white"></div>

              <p className="text-pink-500 font-semibold">
                {item.date}
              </p>

              <h3 className="text-3xl font-bold mt-2">
                {item.title}
              </h3>

              <p className="text-gray-600 mt-3">
                {item.desc}
              </p>
            </motion.div>
          ))}

        </div>

        <div className="mt-12 text-center">
          <button
            onClick={next}
            className="rounded-full bg-pink-500 px-8 py-4 font-semibold text-white shadow-xl transition hover:bg-pink-600"
          >
            Why I Love You ❤️
          </button>
        </div>

      </div>
    </section>
  );
}