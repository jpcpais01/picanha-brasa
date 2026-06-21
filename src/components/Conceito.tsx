"use client";

import React from "react";
import Image from "next/image";
import { Flame, CheckCircle, Award } from "lucide-react";

export default function Conceito() {
  return (
    <section id="conceito" className="py-24 sm:py-32 bg-charcoal-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute right-0 top-1/4 w-[300px] h-[300px] bg-terracotta-500/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute left-10 bottom-10 w-[200px] h-[200px] bg-gold-500/5 blur-[80px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Image with layered visual styling (Asymmetrical layout) */}
          <div className="lg:col-span-5 relative w-full aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] rounded-sm overflow-hidden shadow-2xl group">
            {/* Ambient shadow border */}
            <div className="absolute inset-0 border border-charcoal-800 m-4 z-10 pointer-events-none group-hover:border-terracotta-500/30 transition-colors duration-500" />
            <Image
              src="/assets/espaco_interior.png"
              alt="Ambiente acolhedor e rústico do Picanha & Brasa"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            {/* Overlay to merge with our aesthetic */}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent" />
            
            {/* Absolute badge */}
            <div className="absolute bottom-8 left-8 bg-charcoal-950/90 backdrop-blur-md border border-charcoal-800 p-5 rounded-sm flex items-center space-x-4 max-w-[280px]">
              <div className="bg-terracotta-500/20 p-3 rounded-full">
                <Flame className="w-6 h-6 text-terracotta-500" />
              </div>
              <div>
                <p className="text-xs text-muted-gray uppercase tracking-widest font-semibold">Grelha Ativa</p>
                <p className="text-sm font-serif text-offwhite font-medium">Carvão de Carvalho 100% Orgânico</p>
              </div>
            </div>
          </div>

          {/* Right Column: Copy & Narrative details */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <span className="text-terracotta-500 font-medium tracking-[0.2em] text-xs sm:text-sm uppercase mb-4">
              A Nossa Essência
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-offwhite leading-tight mb-8">
              Onde o fogo e o tempo esculpem a perfeição da carne
            </h2>
            
            <p className="text-muted-gray text-base sm:text-lg mb-6 leading-relaxed font-light">
              No **Picanha & Brasa**, acreditamos que a grande gastronomia de grelhados assenta em três pilares invioláveis: a seleção intransigente do produto, a paciência da maturação e o controlo absoluto do fogo.
            </p>
            <p className="text-muted-gray text-base sm:text-lg mb-8 leading-relaxed font-light">
              A nossa picanha provém exclusivamente de pastagens certificadas, onde o gado cresce livremente. Cada peça é cortada à mão por especialistas e selada sobre brasa de carvalho selecionado, que confere um aroma fumado inconfundível, uma crosta perfeitamente caramelizada e um interior suculento que se desfaz na boca.
            </p>

            {/* List of Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-charcoal-800">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-offwhite tracking-wide uppercase">Cortes Selecionados</h4>
                  <p className="text-xs text-muted-gray mt-1 leading-relaxed">
                    Apenas as melhores peças de picanha de gado maturado e alimentado a erva.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-offwhite tracking-wide uppercase">Sal de Flor</h4>
                  <p className="text-xs text-muted-gray mt-1 leading-relaxed">
                    Finalizada exclusivamente com cristais puros de flor de sal das salinas portuguesas.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-offwhite tracking-wide uppercase">Adega de Excelência</h4>
                  <p className="text-xs text-muted-gray mt-1 leading-relaxed">
                    Uma carta de vinhos tintos encorpados desenhada para harmonizar com cortes ricos.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-offwhite tracking-wide uppercase">Ambiente Exclusivo</h4>
                  <p className="text-xs text-muted-gray mt-1 leading-relaxed">
                    Decoração intimista que funde a pedra rústica com o calor da madeira natural.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
