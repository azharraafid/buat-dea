"use client";

import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-pink-100">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center"
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 8, -8, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="text-7xl"
        >
          ❤️
        </motion.div>

        <h1 className="mt-6 text-4xl font-bold text-pink-600">
          Happy Girlfriend Day
        </h1>

        <p className="mt-3 text-gray-600">
          Loading our memories...
        </p>

        <div className="mt-8 flex justify-center gap-2">
          {[0,1,2].map((i) => (
            <motion.div
              key={i}
              className="h-3 w-3 rounded-full bg-pink-500"
              animate={{
                y: [0,-8,0],
              }}
              transition={{
                repeat: Infinity,
                duration: 0.6,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}   