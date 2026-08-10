import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SmoothScroll from "@/components/SmoothScroll";
import Intro from "@/components/Intro";
import Menu from "@/components/Menu";
import Story from "@/components/Story";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <main>
        <div className="pointer-events-none fixed bottom-5 left-5 z-40 rounded-full border border-[#191714]/10 bg-[#f3efe8]/90 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#6f665e] shadow-sm backdrop-blur-md">
  Concept Demo
</div>
        <Navbar />
        <div className="flex items-center justify-center gap-3 border-b border-[#191714]/10 px-6 py-3 text-center">
  <span className="h-1.5 w-1.5 rounded-full bg-[#b99b82]" />

  <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#6f665e]">
    Seasonal pour
  </span>

  <span className="text-xs text-[#191714]">
    Vanilla Cold Brew
  </span>

  <span className="hidden text-[#8b8178] sm:inline">·</span>

  <span className="hidden text-[10px] uppercase tracking-[0.15em] text-[#8b8178] sm:inline">
    Available this week
  </span>
</div>
        <Hero />
        <Intro />
         <Menu />
         <Story />
         <Gallery />
         <Reviews />
         <Location />
         <Footer />
      </main>
    </SmoothScroll>
  );
}