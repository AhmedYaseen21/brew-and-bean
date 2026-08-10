"use client";

import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { business } from "@/config/business";
import { getWhatsAppUrl } from "@/lib/whatsapp";

gsap.registerPlugin(ScrollTrigger);

export default function Location() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".location-content", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".location-map", {
        scale: 0.92,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".location-map",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-[#191714] px-6 py-32 text-[#f3efe8] md:px-10 md:py-48"
    >
      <div className="mx-auto max-w-7xl">
        <div className="location-content mb-16">
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#a99d91]">
            Come Say Hello
          </p>

          <h2 className="max-w-5xl font-serif text-[clamp(3.5rem,8vw,8rem)] leading-[0.85] tracking-[-0.06em]">
            YOUR NEXT
            <br />
            <span className="italic text-[#b99b82]">COFFEE BREAK.</span>
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="flex flex-col justify-between rounded-[1.5rem] bg-[#2a2420] p-8 md:p-10">
            <div>
              <div className="mb-10 flex items-start gap-4">
                <MapPin className="mt-1 shrink-0 text-[#b99b82]" size={20} />

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#8f8479]">
                    Find Us
                  </p>

                  <p className="mt-3 max-w-xs text-lg leading-7">
                    {business.address.line1}
<br />
{business.address.line2}
                  </p>
                </div>
              </div>

              <div className="mb-10 flex items-start gap-4">
                <Clock className="mt-1 shrink-0 text-[#b99b82]" size={20} />

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#8f8479]">
                    Opening Hours
                  </p>

                  <p className="mt-3 text-lg leading-7">
                    {business.hours.weekdays}
<br />
{business.hours.weekends}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="mt-1 shrink-0 text-[#b99b82]" size={20} />

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#8f8479]">
                    Call Us
                  </p>

                  <a
  href={`tel:${business.phone}`}
  className="mt-3 block text-lg transition-opacity hover:opacity-60"
>
  {business.phone}
</a>
                </div>
              </div>
            </div>

           <a
  href={getWhatsAppUrl(
    `Hi ${business.name}! I'd like to know your exact location and directions.`
  )}
  target="_blank"
  rel="noopener noreferrer"
  className="group mt-12 flex w-fit items-center gap-3 rounded-full bg-[#f3efe8] px-6 py-4 text-sm font-medium text-[#191714]"
>
  Ask for Directions
  <ArrowUpRight
    size={17}
    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
  />
</a>
          </div>

          <div className="location-map relative min-h-[450px] overflow-hidden rounded-[1.5rem] bg-[#d9d0c5]">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-full bg-[#191714] px-6 py-4 text-sm text-[#f3efe8] shadow-xl">
                BREW & BEAN
              </div>
            </div>

            <div className="absolute bottom-5 left-5 rounded-full bg-[#f3efe8]/90 px-4 py-2 backdrop-blur-md">
              <span className="text-xs uppercase tracking-[0.2em] text-[#191714]">
                Downtown
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}