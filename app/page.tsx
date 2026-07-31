"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

import LoadingScreen from "@/components/LoadingScreen";
import Hero from "@/components/Hero";
import Envelope from "@/components/Envelope";
import Letter from "@/components/Letter";
import Gallery from "@/components/Gallery";
import Timeline from "@/components/Timeline";
import Reasons from "@/components/Reasons";
import LoveCounter from "@/components/LoveCounter";
import Ending from "@/components/Ending";


export default function Home() {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const timer = setTimeout(() => {
    setLoading(false);
  }, 2500);

  return () => clearTimeout(timer);
}, []);

if (loading) {
  return <LoadingScreen />;
}
 return (
  <AnimatePresence mode="wait">
    <motion.div
  key={step}
  initial={{
  opacity: 0,
  y: 40,
}}

animate={{
  opacity: 1,
  y: 0,
}}

exit={{
  opacity: 0,
  y: -40,
}}
>
      {step === 0 && <Hero next={() => setStep(1)} />}
      {step === 1 && <Envelope next={() => setStep(2)} />}
      {step === 2 && <Letter next={() => setStep(3)} />}
      {step === 3 && <Gallery next={() => setStep(4)} />}
      {step === 4 && <Timeline next={() => setStep(5)} />}
      {step === 5 && <Reasons next={() => setStep(6)} />}
      {step === 6 && <LoveCounter next={() => setStep(7)} />}
      {step === 7 && <Ending restart={() => setStep(0)} />}
    </motion.div>
  </AnimatePresence>
    );
}