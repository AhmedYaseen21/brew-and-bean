"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    quote:
      "The kind of café you visit for coffee and somehow stay for three hours.",
    name: "Maya R.",
    detail: "Regular guest",
  },
  {
    quote:
      "Beautiful space, excellent coffee and genuinely thoughtful service.",
    name: "Daniel K.",
    detail: "Coffee enthusiast",
  },
  {
    quote:
      "Every visit feels relaxed, warm and just a little special.",
    name: "Anika S.",
    detail: "Local guide",
  },
];

export default function Reviews() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".reviews-header", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".review-card", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".reviews-grid",
          start: "top 80%",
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
        <div className="reviews-header mb-16">
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#8b8178]">
            Guest Notes
          </p>

          <h2 className="max-w-4xl font-serif text-[clamp(3.5rem,7vw,7rem)] leading-[0.88] tracking-[-0.05em] text-[#191714]">
            GOOD COFFEE.
            <br />
            <span className="italic text-[#3b2920]">GOOD WORDS.</span>
          </h2>
        </div>

        <div className="reviews-grid grid gap-5 md:grid-cols-3">
          {reviews.map((review, index) => (
            <article
              key={review.name}
              className={`review-card rounded-[1.5rem] border border-[#191714]/10 p-7 md:p-8 ${
                index === 1 ? "md:translate-y-12" : ""
              }`}
            >
              <div className="mb-16 text-sm tracking-[0.2em] text-[#8b8178]">
                0{index + 1}
              </div>

              <blockquote className="font-serif text-2xl leading-tight text-[#191714] md:text-3xl">
                “{review.quote}”
              </blockquote>

              <div className="mt-10 border-t border-[#191714]/10 pt-5">
                <p className="text-sm font-medium">{review.name}</p>
                <p className="mt-1 text-xs text-[#8b8178]">
                  {review.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}