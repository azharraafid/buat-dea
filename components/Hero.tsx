"use client";

type HeroProps = {
  next: () => void;
};
import { motion } from "framer-motion";
import FloatingHearts from "./FloatingHearts";

export default function Hero({ next }: HeroProps) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-pink-200 via-rose-100 to-pink-300 px-6">

      {/* Floating Hearts */}
      <FloatingHearts />

      {/* Blur Background */}
      <div className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-pink-400/30 blur-3xl"></div>
      <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-purple-300/30 blur-3xl"></div>

      {/* Content */}
    <motion.div
  initial={{
    opacity: 0,
    scale: 0.9,
    y: 40,
  }}
  animate={{
    opacity: 1,
    scale: 1,
    y: 0,
  }}
  transition={{
    duration: 1,
    ease: "easeOut",
  }}
        className="relative z-10 mx-auto max-w-3xl text-center"
      >
        <motion.h1
  initial={{
    opacity: 0,
    y: 50,
  }}
  animate={{
    opacity: 1,
    y: 0,
  }}
  transition={{
    delay: 0.3,
    duration: 0.8,
  }}
          className="text-5xl font-bold leading-tight text-pink-600 sm:text-6xl md:text-7xl lg:text-8xl"
        >
         Happy Girlfriend
        <br />
        <span className="text-rose-500">Day ❤️</span>
        </motion.h1>

        <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-gray-700 sm:text-lg md:text-xl">
          Every day with you is another page in our beautiful storyyyy. ❤️
        </p>

      <button
  onClick={next}
  className="mt-10 inline-flex items-center rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-8 py-4 text-base font-semibold text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:shadow-pink-300"
>
  Open Your Surprise 💝
</button>
        <motion.div
  animate={{ y: [0, 8, 0] }}
  transition={{ repeat: Infinity, duration: 1.5 }}
  className="mt-8 text-pink-500"
>
  <p className="text-sm">Scroll Down</p>
  <p className="text-2xl">↓</p>
</motion.div>
      </motion.div>
    </section>
  );
}