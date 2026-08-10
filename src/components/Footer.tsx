"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { business } from "@/config/business";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".footer-heading", {
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      className="bg-[#f3efe8] px-6 pb-8 pt-32 md:px-10 md:pt-48"
    >
      <div className="mx-auto max-w-7xl">
        <div className="border-b border-[#191714]/15 pb-24">
          <p className="mb-8 text-xs uppercase tracking-[0.3em] text-[#8b8178]">
            Until next time
          </p>

          <h2 className="footer-heading max-w-5xl font-serif text-[clamp(4rem,10vw,10rem)] leading-[0.8] tracking-[-0.07em] text-[#191714]">
            STAY FOR
            <br />
            <span className="italic text-[#3b2920]">ONE MORE.</span>
          </h2>
<a
  href={getWhatsAppUrl()}
  target="_blank"
  rel="noopener noreferrer"
  className="group mt-12 flex w-fit items-center gap-3 rounded-full bg-[#191714] px-7 py-5 text-sm text-[#f3efe8]"
>
  Chat with us
  <ArrowUpRight
    size={18}
    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
  />
</a>
        </div>

        <div className="flex flex-col justify-between gap-8 py-8 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em]">
              BREW & BEAN
            </p>

            <p className="mt-2 text-xs text-[#8b8178]">
              Crafted coffee. Fresh moments.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a
  href={business.social.instagram}
  target="_blank"
  rel="noopener noreferrer"
  className="text-sm transition-opacity hover:opacity-60"
>
  Instagram
</a>
  <p className="text-xs text-[#8b8178]">
    © 2026 Brew & Bean
  </p>
</div>
        </div>
      </div>
    </footer>
  );
}