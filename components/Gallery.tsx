"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

type GalleryProps = {
  next: () => void;
};

const photos = [
  "/images/1 (1).jpeg",
  "/images/1 (1).jpg",
  "/images/1 (2).jpeg",
  "/images/1 (3).jpeg",
];

export default function Gallery({ next }: GalleryProps) {
    const [open, setOpen] = useState(false);
const [index, setIndex] = useState(0);
  return (
    <section className="min-h-screen bg-pink-50 py-20 px-6 flex items-center">
      <div className="mx-auto max-w-6xl w-full">
        <h2 className="mb-4 text-center text-4xl font-bold text-pink-600 md:text-5xl">
          📸 fotbar kitaa hihii
        </h2>

        <p className="mb-14 text-center text-gray-600">
          keren gakk kerennn gakkkkkkkkkkkkkk!!!!!!!!
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {photos.map((photo, index) => (
            <motion.div
  key={index}
  onClick={() => {
    setIndex(index);
    setOpen(true);
  }}
  whileHover={{
    scale: 1.04,
    rotate: index % 2 === 0 ? -2 : 2,
  }}
  transition={{ duration: 0.3 }}
  className="cursor-pointer rounded-[28px] bg-white p-3 shadow-xl"
>
              <Image
                src={photo}
                alt={`Memory ${index + 1}`}
                width={600}
                height={600}
                className="h-48 w-full rounded-[20px] object-cover sm:h-64 md:h-72"
              />
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={next}
            className="rounded-full bg-pink-500 px-8 py-4 font-semibold text-white shadow-xl transition hover:bg-pink-600"
          >
            Our Journey 🌸
          </button>
        </div>
      </div>

<Lightbox
  open={open}
  close={() => setOpen(false)}
  index={index}
  slides={photos.map((photo) => ({
    src: photo,
  }))}
/>

</section>
    
  );
}