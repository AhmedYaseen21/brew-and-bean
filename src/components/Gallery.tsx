"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const images = [
  {
    src: "https://images.unsplash.com/photo-1511081692775-05d0f180a065?auto=format&fit=crop&w=1200&q=85",
    alt: "Coffee and pastry",
    className: "md:col-span-7 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",
    alt: "Fresh coffee",
    className: "md:col-span-5",
  },
  {
    src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=900&q=85",
    alt: "Café interior",
    className: "md:col-span-5",
  },
  {
    src: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?auto=format&fit=crop&w=1200&q=85",
    alt: "Latte art",
    className: "md:col-span-5",
  },
  {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85",
    alt: "Coffee shop atmosphere",
    className: "md:col-span-7",
  },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gallery-header", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".gallery-item", {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".gallery-grid",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="bg-[#191714] px-6 py-32 text-[#f3efe8] md:px-10 md:py-48"
    >
      <div className="mx-auto max-w-7xl">
        <div className="gallery-header mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#a99d91]">
              Inside Brew & Bean
            </p>

            <h2 className="font-serif text-[clamp(3.5rem,8vw,8rem)] leading-[0.85] tracking-[-0.06em]">
              A SPACE
              <br />
              <span className="italic text-[#b99b82]">TO SAVOR.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#8f8479]">
            From the first pour to the final bite, every corner of Brew &
            Bean is designed to make ordinary moments feel a little more
            special.
          </p>
        </div>

        <div className="gallery-grid grid gap-5 md:grid-cols-12 md:auto-rows-[260px]">
          {images.map((image, index) => (
            <div
              key={`${image.src}-${index}`}
              className={`gallery-item group relative min-h-[320px] overflow-hidden rounded-[1.5rem] md:min-h-0 ${image.className}`}
            >
              <Image
  src={image.src}
  alt={image.alt}
  fill
  sizes="(max-width: 768px) 100vw, 60vw"
  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
/>

              <div className="absolute inset-0 bg-black/10 transition-colors duration-500 group-hover:bg-black/0" />

              <div className="absolute bottom-5 left-5 rounded-full bg-[#f3efe8]/90 px-4 py-2 opacity-0 backdrop-blur-md transition-opacity duration-500 group-hover:opacity-100">
                <span className="text-xs uppercase tracking-[0.2em] text-[#191714]">
                  Brew & Bean
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}