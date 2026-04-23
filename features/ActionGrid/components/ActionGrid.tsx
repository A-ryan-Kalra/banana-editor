"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function ActionGrid() {
  const images = [
    "/images/demo1.png",
    "/images/demo2.png",
    "/images/demo3.png",
    "/images/demo4.png",
  ];

  return (
    <section className="py-24 px-4 max-w-6xl mx-auto w-full">
      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold text-white mb-4">See it in action</h2>
        <p className="text-neutral-400">
          A quick look at how Image Studio works.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {images.map((src, index) => (
          <motion.div
            key={src}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
            className="relative aspect-5/6 rounded-2xl overflow-hidden border border-white/10  hover:border-amber-300 bg-white/[0.02] border"
          >
            <Image
              src={src}
              alt={`Feature display ${index + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover hover:scale-105 transition duration-500"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
