import { AnimateIn } from "@/components/AnimateIn";
import { MockWindow } from "@/components/MockWindow";
import ShowBackground from "@/components/ShowBackground";

export function Hero() {
  return (
    <section className="pt-32 pb-20 flex flex-col items-center justify-center text-center relative overflow-hidden">
      <ShowBackground />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-[#e8e82f]/10 blur-[120px] rounded-full pointer-events-none -z-10" />
      <AnimateIn delay={0.1} className="z-10">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 mb-8">
          <div className="w-2 h-2 rounded-full bg-[#e8352f]" />
          <span className="text-white/70">In Progress</span>
        </div>
      </AnimateIn>

      <AnimateIn delay={0.2} className="z-10 max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
          Create stunning visuals <br />
          instantly with <br />
          <span className="text-[#e8e82f] text-glow">Banana Editor.</span>{" "}
          <br />
        </h1>
      </AnimateIn>

      <AnimateIn delay={0.3} className="z-10 max-w-2xl mx-auto px-4 mb-10">
        <p className="text-lg text-neutral-400">
          Banana Editor is an AI-powered image studio that helps you create,
          edit, and refine visuals in seconds — no design skills required.
        </p>
      </AnimateIn>

      <AnimateIn delay={0.6} className="z-10 w-full">
        <MockWindow />
      </AnimateIn>
    </section>
  );
}
