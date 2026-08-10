"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Intro() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".intro-line", {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".intro-description", {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#f3efe8] px-6 py-32 md:px-10 md:py-48"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-[1fr_0.7fr]">
          <div>
            <p className="mb-8 text-xs uppercase tracking-[0.3em] text-[#8b8178]">
              Our Philosophy
            </p>

            <h2 className="font-serif text-[clamp(3rem,7vw,7rem)] leading-[0.9] tracking-[-0.05em] text-[#191714]">
              <span className="intro-line block">COFFEE IS</span>
              <span className="intro-line block">MORE THAN</span>
              <span className="intro-line block italic text-[#3b2920]">
                A DRINK.
              </span>
            </h2>
          </div>

          <div className="flex items-end">
            <p className="intro-description max-w-md text-lg leading-8 text-[#6f665e]">
              Every cup is an invitation to slow down, connect and enjoy
              something made with care. From our carefully selected beans to
              the last sip, we believe the little details matter.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}