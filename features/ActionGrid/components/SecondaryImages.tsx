"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export function SecondaryImages() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 40%", "end start"],
  });

  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-30%", "0%"]);

  return (
    <section ref={containerRef} className="py-24 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#e8e82f]/5 to-transparent pointer-events-none" />
      <div className="text-center flex items-center flex-col mb-20 space-y-4 ">
        <div className="flex text-6xl gap-x-4">
          <h2 className="">Get inspired:</h2>
          <span className="text-[#e8e82f] text-glow font-bold">
            Banana Editor
          </span>{" "}
        </div>
        <p className="text-2xl">
          Take a look at these fun ways that people are using Banana Editor to
          reimagine their photos.
        </p>
      </div>
      <div className="max-w-[100vw] overflow-hidden flex flex-col gap-8">
        <motion.div style={{ x: x1 }} className="flex gap-8 w-max px-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="w-[400px] h-[350px] relative rounded-2xl overflow-hidden border border-white/10 opacity-70 hover:opacity-100 transition-opacity"
            >
              <Image
                src={`/images/gridImages/grid_item_${i}.png`}
                alt="Secondary feature"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
              />
            </div>
          ))}
        </motion.div>

        <motion.div
          style={{ x: x2 }}
          className="flex gap-8 w-max px-4 -ml-[200px]"
        >
          {[4, 5, 6, 7].map((i) => (
            <div
              key={i}
              className="w-[400px] h-[350px] relative rounded-2xl overflow-hidden border border-white/10 opacity-70 hover:opacity-100 transition-opacity"
            >
              <Image
                src={`/images/gridImages/grid_item_${i}.png`}
                alt="Secondary feature"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
