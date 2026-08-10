"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power4.out",
        },
      });

      timeline
        .from(".hero-nav", {
          y: -30,
          opacity: 0,
          duration: 1,
        })
        .from(
          ".hero-label",
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.5"
        )
        .from(
          ".hero-title-line",
          {
            yPercent: 110,
            opacity: 0,
            duration: 1.1,
            stagger: 0.12,
          },
          "-=0.5"
        )
        .from(
          ".hero-description",
          {
            y: 25,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.6"
        )
        .from(
          ".hero-buttons",
          {
            y: 25,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.5"
        )
        .from(
          ".hero-image",
          {
            scale: 1.15,
            opacity: 0,
            duration: 1.5,
          },
          "-=1"
        )
        .from(
          ".hero-scroll",
          {
            opacity: 0,
            duration: 0.8,
          },
          "-=0.5"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen overflow-hidden bg-[#f3efe8] px-6 pb-10 pt-32 md:px-10"
    >
      <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col justify-between">
        
        <div className="grid flex-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          
          {/* LEFT */}
          <div>
            <div className="hero-label mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-[#3b2920]" />
              <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#3b2920]">
                Specialty Coffee & Good Food
              </span>
            </div>

            <div className="overflow-hidden">
              <h1 className="font-serif text-[clamp(4rem,9vw,9rem)] font-medium leading-[0.82] tracking-[-0.06em] text-[#191714]">
                <span className="hero-title-line block">CRAFTED</span>
                <span className="hero-title-line block italic text-[#3b2920]">
                  COFFEE.
                </span>
                <span className="hero-title-line block">FRESH</span>
                <span className="hero-title-line block">MOMENTS.</span>
              </h1>
            </div>

            <p className="hero-description mt-10 max-w-md text-base leading-7 text-[#6f665e] md:text-lg">
              Thoughtfully brewed coffee, fresh food and a space designed
              for slowing down and enjoying the moment.
            </p>

            <div className="hero-buttons mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#menu"
                className="group flex items-center gap-3 rounded-full bg-[#191714] px-6 py-4 text-sm font-medium text-[#f3efe8] transition-transform duration-300 hover:scale-105"
              >
                Explore Menu
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="#story"
                className="rounded-full border border-[#191714]/20 px-6 py-4 text-sm font-medium transition-colors duration-300 hover:bg-[#191714] hover:text-[#f3efe8]"
              >
                Our Story
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div className="hero-image relative h-[55vh] min-h-[420px] overflow-hidden rounded-[2rem] lg:h-[72vh]">
            <Image
  src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=85"
  alt="Freshly brewed coffee at Brew & Bean"
  fill
  priority
  sizes="(max-width: 1024px) 100vw, 50vw"
  className="object-cover"
/>

            <div className="absolute inset-0 bg-black/10" />

            <div className="absolute bottom-6 left-6 rounded-full bg-[#f3efe8]/90 px-5 py-3 backdrop-blur-md">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#191714]">
                Est. 2026
              </span>
            </div>
          </div>
        </div>

        {/* SCROLL */}
        <div className="hero-scroll mt-10 flex items-center justify-between border-t border-[#191714]/10 pt-5">
          <span className="text-xs uppercase tracking-[0.25em] text-[#8b8178]">
            Scroll to explore
          </span>

          <ArrowDown size={18} className="animate-bounce" />
        </div>
      </div>
    </section>
  );
}