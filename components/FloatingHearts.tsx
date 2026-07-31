"use client";

import { FaHeart } from "react-icons/fa";

export default function FloatingHearts() {
  return (
    <>
      {[...Array(15)].map((_, i) => (
        <FaHeart
          key={i}
          className="absolute text-pink-400 opacity-30 animate-pulse"
          style={{
            left: `${i * 7}%`,
            top: `${(i % 5) * 20}%`,
            fontSize: `${20 + (i % 3) * 10}px`,
          }}
        />
      ))}
    </>
  );
}