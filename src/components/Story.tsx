"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function Story() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".story-heading", {
        y: 80,
        opacity: 0,
        duration: 1.1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".story-image", {
        scale: 1.15,
        opacity: 0,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".story-image-wrapper",
          start: "top 80%",
        },
      });

      gsap.to(".story-image", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: ".story-image-wrapper",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.from(".story-card", {
        x: 80,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".story-card",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="overflow-hidden bg-[#f3efe8] px-6 py-32 md:px-10 md:py-48"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-20">
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#8b8178]">
            Our Story
          </p>

          <h2 className="story-heading max-w-5xl font-serif text-[clamp(3.5rem,8vw,8rem)] leading-[0.86] tracking-[-0.06em] text-[#191714]">
            MADE FOR
            <br />
            <span className="italic text-[#3b2920]">SLOWER</span> MOMENTS.
          </h2>
        </div>

        <div className="relative">
          <div className="story-image-wrapper relative h-[65vh] min-h-[500px] overflow-hidden rounded-[2rem] md:h-[75vh]">
            <Image
  src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1800&q=85"
  alt="Warm interior of Brew & Bean café"
  fill
  sizes="(max-width: 768px) 100vw, 90vw"
  className="story-image absolute inset-[-8%] h-[116%] w-full object-cover"
/>

            <div className="absolute inset-0 bg-black/20" />

            <div className="absolute left-6 top-6 rounded-full bg-[#f3efe8]/90 px-5 py-3 backdrop-blur-md md:left-8 md:top-8">
              <span className="text-xs uppercase tracking-[0.2em] text-[#191714]">
                Since 2026
              </span>
            </div>
          </div>

          <div className="story-card relative mt-[-5rem] ml-auto max-w-xl rounded-[1.5rem] bg-[#191714] p-8 text-[#f3efe8] md:mt-[-8rem] md:mr-12 md:p-12">
            <p className="text-lg leading-8 text-[#c4b8ac] md:text-xl">
              Brew & Bean started with a simple idea: create a place where
              great coffee doesn't need to be rushed.
            </p>

            <p className="mt-6 text-sm leading-7 text-[#8f8479]">
              We carefully source our beans, prepare every drink with
              intention and create a space where conversations last a little
              longer.
            </p>

            <a
              href="#contact"
              className="group mt-8 inline-flex items-center gap-3 border-b border-[#f3efe8]/30 pb-2 text-sm"
            >
              Discover our story
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}