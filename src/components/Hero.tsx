"use client";

import React from "react";
import Image from "next/image";
import { Calendar, MapPin, Clock, ChevronDown } from "lucide-react";

interface HeroProps {
  onOpenReservations: () => void;
}

export default function Hero({ onOpenReservations }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-charcoal-950 overflow-hidden">
      {/* Background Image with Dark & Warm Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/hero_picanha.png"
          alt="Picanha premium a grelhar sobre brasas de carvalho"
          fill
          priority
          quality={85}
          className="object-cover object-center opacity-40 scale-105 animate-[subtle-zoom_20s_infinite_alternate]"
          sizes="100vw"
        />
        {/* Gradients to blend image */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-transparent to-charcoal-950/50" />
        {/* Glow effect matching embers */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[250px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-12 flex flex-col items-center">
        {/* Accent Tagline */}
        <span className="text-gold-500 font-medium tracking-[0.25em] text-xs sm:text-sm uppercase mb-4 animate-[fade-in-down_0.8s_ease-out]">
          A Arte da Grelha & do Carvão
        </span>

        {/* Poetic Heading */}
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-offwhite max-w-4xl mb-6 animate-[fade-in_1s_ease-out_0.2s_both]">
          O Fogo, o Sal e a <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 via-terracotta-500 to-gold-500">
            Alma da Picanha
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-muted-gray text-base sm:text-xl max-w-2xl mb-10 leading-relaxed font-light animate-[fade-in_1s_ease-out_0.4s_both]">
          Grelhada com mestria sobre brasa de carvalho, honrando a tradição e o sabor autêntico. Uma experiência sensorial única no coração de Lisboa.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 w-full sm:w-auto animate-[fade-in_1s_ease-out_0.6s_both]">
          <button
            onClick={onOpenReservations}
            className="w-full sm:w-auto bg-terracotta-500 hover:bg-terracotta-600 text-white font-medium tracking-wider uppercase px-8 py-4 rounded-sm shadow-lg flex items-center justify-center space-x-2 transition-all duration-300 hover:shadow-terracotta-500/20 hover:translate-y-[-2px] active:translate-y-[1px]"
          >
            <Calendar className="w-4 h-4" />
            <span>Reservar Mesa</span>
          </button>
          <a
            href="#carta"
            className="w-full sm:w-auto border border-charcoal-700 bg-charcoal-900/40 hover:bg-charcoal-900 hover:border-muted-gray text-offwhite font-medium tracking-wider uppercase px-8 py-4 rounded-sm transition-all duration-300 flex items-center justify-center"
          >
            Ver Menu
          </a>
        </div>

        {/* Essential Info Widget */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 w-full max-w-3xl border-t border-b border-charcoal-800/60 py-6 sm:py-4 px-4 bg-charcoal-950/40 backdrop-blur-sm rounded-sm animate-[fade-in_1s_ease-out_0.8s_both]">
          <div className="flex items-center justify-center space-x-3 text-left">
            <MapPin className="w-5 h-5 text-terracotta-500 shrink-0" />
            <div>
              <p className="text-[10px] text-muted-gray uppercase tracking-widest font-semibold">Localização</p>
              <p className="text-sm font-medium text-offwhite">Chiado, Lisboa</p>
            </div>
          </div>
          <div className="flex items-center justify-center space-x-3 text-left border-t sm:border-t-0 sm:border-l sm:border-r border-charcoal-800/60 pt-4 sm:pt-0 sm:px-4">
            <Clock className="w-5 h-5 text-gold-500 shrink-0" />
            <div>
              <p className="text-[10px] text-muted-gray uppercase tracking-widest font-semibold">Hoje Aberto</p>
              <p className="text-sm font-medium text-offwhite">12:00 - 15:30 | 19:00 - 23:30</p>
            </div>
          </div>
          <div className="flex items-center justify-center space-x-3 text-left border-t sm:border-t-0 pt-4 sm:pt-0">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shrink-0" />
            <div>
              <p className="text-[10px] text-muted-gray uppercase tracking-widest font-semibold">Estacionamento</p>
              <p className="text-sm font-medium text-offwhite">Parque Gratuito Privado</p>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-50 hidden md:block">
          <a href="#conceito" className="text-muted-gray hover:text-offwhite transition-colors duration-300">
            <ChevronDown className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  );
}
