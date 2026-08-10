"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { business } from "@/config/business";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-6 py-5 md:px-10 md:py-6">
      <nav className="mx-auto flex max-w-7xl items-center justify-between">
        <a
          href="#"
          onClick={closeMenu}
          className="relative z-50 text-sm font-semibold tracking-[0.25em]"
        >
         {business.name.toUpperCase()}
        </a>

        {/* DESKTOP NAV */}
        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#menu"
            className="text-sm transition-opacity hover:opacity-60"
          >
            Menu
          </a>

          <a
            href="#story"
            className="text-sm transition-opacity hover:opacity-60"
          >
            Our Story
          </a>

          <a
            href="#gallery"
            className="text-sm transition-opacity hover:opacity-60"
          >
            Gallery
          </a>

          <a
            href="#contact"
            className="text-sm transition-opacity hover:opacity-60"
          >
            Contact
          </a>

          <a
            href="#contact"
            className="flex items-center gap-2 rounded-full bg-[#191714] px-5 py-3 text-sm text-[#f3efe8] transition-transform hover:scale-105"
          >
            Visit Us
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full bg-[#191714] text-[#f3efe8] md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* MOBILE MENU */}
        <div
          className={`fixed inset-0 flex min-h-screen flex-col justify-center bg-[#f3efe8] px-8 transition-all duration-500 md:hidden ${
            open
              ? "visible opacity-100"
              : "invisible pointer-events-none opacity-0"
          }`}
        >
          <div className="space-y-7">
            <a
              href="#menu"
              onClick={closeMenu}
              className="block font-serif text-5xl text-[#191714]"
            >
              Menu
            </a>

            <a
              href="#story"
              onClick={closeMenu}
              className="block font-serif text-5xl text-[#191714]"
            >
              Our Story
            </a>

            <a
              href="#gallery"
              onClick={closeMenu}
              className="block font-serif text-5xl text-[#191714]"
            >
              Gallery
            </a>

            <a
              href="#contact"
              onClick={closeMenu}
              className="block font-serif text-5xl text-[#191714]"
            >
              Contact
            </a>
          </div>

          <div className="absolute bottom-8 left-8 right-8 flex justify-between border-t border-[#191714]/10 pt-5">
            <span className="text-xs uppercase tracking-[0.2em] text-[#8b8178]">
              {business.name}
            </span>

            <span className="text-xs uppercase tracking-[0.2em] text-[#8b8178]">
              Est. {business.established}
            </span>
          </div>
        </div>
      </nav>
    </header>
  );
}