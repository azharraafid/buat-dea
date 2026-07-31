"use client";

import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { useEffect, useState } from "react";

type EndingProps = {
  restart: () => void;
};

export default function Ending({ restart }: EndingProps) {
  const [openLetter, setOpenLetter] = useState(false);
  const [message, setMessage] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    confetti({
      particleCount: 180,
      spread: 100,
      origin: { y: 0.6 },
    });

    const savedMessage = localStorage.getItem("love-message");
    if (savedMessage) {
      setMessage(savedMessage);
    }
  }, []);

  const saveMessage = () => {
    localStorage.setItem("love-message", message);

    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.7 },
    });

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  return (
    <section className="min-h-screen bg-gradient-to-b from-pink-100 to-rose-200 flex items-center justify-center px-6 py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-3xl text-center"
      >
        <h2 className="text-5xl font-bold text-pink-600">
          Happy Girlfriend Day ❤️
        </h2>

        <p className="mt-8 text-xl leading-9 text-gray-700">
          Thank you for being part of my life.
          <br />
          Thank you for every smile,
          every laugh,
          and every beautiful memory we've shared.
          <br />
          <br />
          I hope we can celebrate many more
          <br />
          <span className="font-bold text-pink-500">
            19 September
          </span>
          <br />
          together.
          <br />
           I Love You Forever
          <br />
        ❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️
        </p>

       {!openLetter ? (
  <motion.div
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => setOpenLetter(true)}
    className="mt-12 cursor-pointer"
  >
    <div className="mx-auto flex h-48 w-72 items-center justify-center rounded-3xl bg-pink-500 shadow-2xl">
      <div className="text-center">
        <div className="text-7xl">💌</div>
        <p className="mt-4 text-lg font-semibold text-white">
          One Last Surprise
        </p>
      </div>
    </div>
  </motion.div>
) : (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    className="mt-12 rounded-3xl bg-white p-8 shadow-2xl text-left"
  >
    <h3 className="text-3xl font-bold text-pink-500 text-center">
      💌 A Letter From You
    </h3>

    <p className="mt-6 leading-8 text-gray-700">
      Hi Sayang ❤️
      <br /><br />
      Sebelum kamu pergi, aku punya satu permintaan kecil.
      Selama ini aku yang banyak nulis buat kamu.
      Sekarang giliran kamu yang nulis sedikit buat aku.
      Tulis apa aja yang kamu rasain sekarang.
      Mau doa, harapan, cerita, atau cuma bilang
      <b> "aku sayang kamu"</b> juga udah bikin aku seneng banget. ❤️
    </p>

    <textarea
      value={message}
      onChange={(e) => setMessage(e.target.value)}
      placeholder="Tulis pesanmu di sini..."
      className="mt-6 h-40 w-full rounded-2xl border border-pink-200 p-4 outline-none text-black placeholder:text-gray-400"
    />

    <button
      onClick={saveMessage}
      className="mt-6 rounded-full bg-pink-500 px-8 py-3 font-semibold text-white"
    >
      Send ❤️
    </button>

    {saved && (
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-4 text-center font-semibold text-pink-500"
      >
        ❤️ Thank You ❤️
      </motion.p>
    )}
  </motion.div>
)}

        <button
          onClick={restart}
          className="mt-12 rounded-full bg-pink-500 px-8 py-4 text-lg font-semibold text-white shadow-xl transition hover:scale-105 hover:bg-pink-600"
        >
          Replay Our Story 💖
        </button>
      </motion.div>
    </section>
  );
}