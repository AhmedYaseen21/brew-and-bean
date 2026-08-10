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
        <Navbar />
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