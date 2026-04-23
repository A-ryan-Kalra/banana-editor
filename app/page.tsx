import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/features/Hero/components/Hero";
import { ActionGrid } from "@/features/ActionGrid/components/ActionGrid";
import { SecondaryImages } from "@/features/ActionGrid/components/SecondaryImages";
import { FAQ } from "@/features/FAQ/components/FAQ";
import { CursorGlow } from "@/components/CursorGlow";
import { SmoothScroll } from "@/components/SmoothScroll";

export default function Home() {
  return (
    <>
      <SmoothScroll>
        <CursorGlow />
        <Header />
        <main className="flex-1 pt-7">
          <Hero />
          <ActionGrid />
          <SecondaryImages />
          <FAQ />
        </main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
