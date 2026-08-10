"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const menuItems = [
  {
    name: "Velvet Latte",
    description: "Double espresso, silky steamed milk",
    price: "₹220",
    image:
      "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Classic Cappuccino",
    description: "Espresso, microfoam, cocoa dust",
    price: "₹200",
    image:
      "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Iced Vanilla",
    description: "Cold brew, vanilla, fresh milk",
    price: "₹240",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Butter Croissant",
    description: "Flaky, golden, baked fresh daily",
    price: "₹180",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
  },
];

export default function Menu() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".menu-header", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".menu-card", {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".menu-grid",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="bg-[#191714] px-6 py-32 text-[#f3efe8] md:px-10 md:py-48"
    >
      <div className="mx-auto max-w-7xl">
        {/* HEADER */}
        <div className="menu-header mb-20 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#a99d91]">
              The Menu
            </p>

            <h2 className="font-serif text-[clamp(3.5rem,8vw,8rem)] leading-[0.85] tracking-[-0.06em]">
              SIGNATURE
              <br />
              <span className="italic text-[#b99b82]">FAVOURITES.</span>
            </h2>
          </div>

          <a
            href="#contact"
            className="group flex w-fit items-center gap-3 border-b border-[#f3efe8]/30 pb-2 text-sm"
          >
            View full menu
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>

        {/* MENU GRID */}
        <div className="menu-grid grid gap-x-6 gap-y-16 md:grid-cols-2">
          {menuItems.map((item, index) => (
            <article
              key={item.name}
              className={`menu-card group ${
                index % 2 === 1 ? "md:mt-24" : ""
              }`}
            >
              <div className="relative mb-6 aspect-[4/5] overflow-hidden rounded-[1.5rem]">
                <Image
  src={item.image}
  alt={item.name}
  fill
  sizes="(max-width: 768px) 100vw, 50vw"
  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
/>

                <div className="absolute inset-0 bg-black/10 transition-colors duration-500 group-hover:bg-black/0" />

                <div className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#f3efe8] text-[#191714] opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <ArrowUpRight size={18} />
                </div>
              </div>

              <div className="flex items-start justify-between gap-6 border-b border-[#f3efe8]/15 pb-5">
                <div>
                  <h3 className="font-serif text-2xl md:text-3xl">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-sm text-[#a99d91]">
                    {item.description}
                  </p>
                </div>

                <span className="shrink-0 text-sm text-[#b99b82]">
                  {item.price}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}