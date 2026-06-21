"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Flame } from "lucide-react";

interface NavbarProps {
  onOpenReservations: () => void;
}

export default function Navbar({ onOpenReservations }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-charcoal-950/85 backdrop-blur-md border-b border-charcoal-800/40 py-3 shadow-lg"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2 group">
            <Flame className="w-6 h-6 text-gold-500 group-hover:text-terracotta-500 transition-colors duration-300" />
            <span className="font-serif text-2xl tracking-wider font-semibold text-offwhite group-hover:text-gold-500 transition-colors duration-300">
              Picanha & Brasa
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#conceito"
              className="text-muted-gray hover:text-gold-500 transition-colors duration-300 text-sm font-medium tracking-wide uppercase"
            >
              O Espaço
            </a>
            <a
              href="#carta"
              className="text-muted-gray hover:text-gold-500 transition-colors duration-300 text-sm font-medium tracking-wide uppercase"
            >
              Menu
            </a>
            <a
              href="#galeria"
              className="text-muted-gray hover:text-gold-500 transition-colors duration-300 text-sm font-medium tracking-wide uppercase"
            >
              Experiência
            </a>
            <a
              href="#contactos"
              className="text-muted-gray hover:text-gold-500 transition-colors duration-300 text-sm font-medium tracking-wide uppercase"
            >
              Contactos
            </a>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <button
              onClick={onOpenReservations}
              className="bg-terracotta-500 hover:bg-terracotta-600 text-white font-medium text-sm tracking-wide uppercase px-6 py-3 rounded-sm shadow-md transition-all duration-300 hover:shadow-terracotta-500/10 hover:translate-y-[-1px] active:translate-y-[1px]"
            >
              Reservar Mesa
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-sm text-muted-gray hover:text-offwhite hover:bg-charcoal-900 transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-x-0 top-[73px] bg-charcoal-950/98 backdrop-blur-lg border-b border-charcoal-800/80 transition-all duration-300 ease-in-out md:hidden ${
          isOpen ? "opacity-100 translate-y-0 h-auto py-6" : "opacity-0 -translate-y-4 h-0 overflow-hidden pointer-events-none"
        }`}
      >
        <div className="px-4 space-y-4 flex flex-col items-center">
          <a
            href="#conceito"
            onClick={() => setIsOpen(false)}
            className="text-offwhite hover:text-gold-500 transition-colors block text-base font-medium tracking-widest uppercase py-2"
          >
            O Espaço
          </a>
          <a
            href="#carta"
            onClick={() => setIsOpen(false)}
            className="text-offwhite hover:text-gold-500 transition-colors block text-base font-medium tracking-widest uppercase py-2"
          >
            Menu
          </a>
          <a
            href="#galeria"
            onClick={() => setIsOpen(false)}
            className="text-offwhite hover:text-gold-500 transition-colors block text-base font-medium tracking-widest uppercase py-2"
          >
            Experiência
          </a>
          <a
            href="#contactos"
            onClick={() => setIsOpen(false)}
            className="text-offwhite hover:text-gold-500 transition-colors block text-base font-medium tracking-widest uppercase py-2"
          >
            Contactos
          </a>
          <button
            onClick={() => {
              setIsOpen(false);
              onOpenReservations();
            }}
            className="w-full bg-terracotta-500 hover:bg-terracotta-600 text-white font-medium text-sm tracking-wide uppercase py-3 rounded-sm shadow-md transition-colors mt-2"
          >
            Reservar Mesa
          </button>
        </div>
      </div>
    </nav>
  );
}
