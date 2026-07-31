"use client";

import { motion } from "framer-motion";
import Image from "next/image";

type ReasonsProps = {
  next: () => void;
};

const reasons = [
  {
    emoji: "😊",
    title: "Your Smile",
    desc: "Your smile always brightens my day.",
    image: "/images/2 (2).jpeg",
  },
  {
    emoji: "🤍",
    title: "Your Kindness",
    desc: "You always make everyone feel comfortable.",
    image: "/images/2 (4).jpeg",
  },
  {
    emoji: "🌸",
    title: "Your Support",
    desc: "Thank you for always believing in me.",
    image: "/images/2 (1).jpeg",
  },
  {
    emoji: "❤️",
    title: "Everything About You",
    desc: "Every little thing about you makes me fall in love again.",
    image: "/images/2 (3).jpeg",
  },
];

export default function Reasons({ next }: ReasonsProps) {
  return (
    <section className="min-h-screen bg-pink-50 py-24 px-6 flex items-center">
      <div className="max-w-6xl mx-auto w-full">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-center text-pink-600 mb-16"
        >
          Why I Love You ❤️
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
    {reasons.map((item, index) => (
 <motion.div
  key={index}
  initial={{ opacity: 0, y: 60 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.6,
    delay: index * 0.2,
  }}
  whileHover={{
    y: -10,
    scale: 1.03,
  }}
  className="relative overflow-hidden rounded-3xl shadow-xl min-h-[330px]"
>
  {/* Foto */}
  <Image
  src={item.image}
  alt=""
  fill
  sizes="(max-width:768px) 100vw, 25vw"
  className="object-cover opacity-40"
/>

<div className="absolute inset-0 bg-white/20" />


  {/* Isi */}
  <div className="relative z-10 flex h-full flex-col items-center justify-center p-8">
    <div className="mb-5 text-6xl">
      {item.emoji}
    </div>

    <h3 className="text-2xl font-bold text-pink-500">
      {item.title}
    </h3>

    <p className="mt-4 text-gray-700">
      {item.desc}
    </p>
  </div>
</motion.div>
))}
        </div>

        <div className="mt-14 text-center">
          <button
            onClick={next}
            className="rounded-full bg-pink-500 px-8 py-4 font-semibold text-white shadow-xl transition hover:bg-pink-600"
          >
            How Long Have We Been Together? ⏳
          </button>
        </div>

      </div>
    </section>
  );
}