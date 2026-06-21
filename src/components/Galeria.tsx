"use client";

import React from "react";
import Image from "next/image";
import { Star, MessageSquare } from "lucide-react";

interface Testimonial {
  id: number;
  author: string;
  rating: number;
  text: string;
  date: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    author: "João Silva",
    rating: 5,
    text: "A melhor picanha que já comi em Lisboa. O sabor do fumo de carvalho é incrível, e a textura da carne é divinal. O serviço é de uma simpatia e profissionalismo ímpares. O espaço é deslumbrante!",
    date: "Há uma semana"
  },
  {
    id: 2,
    author: "Ana Martins",
    rating: 5,
    text: "Ambiente acolhedor e muito sofisticado. Ideal para um jantar especial. A picanha de maturação exclusiva é um verdadeiro manjar dos deuses, derrete-se na boca. Sem dúvida para regressar.",
    date: "Há 3 semanas"
  },
  {
    id: 3,
    author: "Carlos Santos",
    rating: 5,
    text: "O chouriço assado na brasa à nossa frente é uma entrada espetacular. Recomendo também a farofa e o abacaxi grelhado com gelado. A carta de vinhos é muito bem selecionada para acompanhar carne vermelha.",
    date: "Há um mês"
  }
];

const galleryImages = [
  {
    src: "/assets/espaco_interior.png",
    alt: "Interior acolhedor do restaurante Picanha & Brasa",
    caption: "O Ambiente"
  },
  {
    src: "/assets/picanha_fatiada.png",
    alt: "Picanha premium fatiada com sal grosso",
    caption: "O Corte Principal"
  },
  {
    src: "/assets/entrada_chourico.png",
    alt: "Chouriço assado tradicional português",
    caption: "A Tradição"
  },
  {
    src: "/assets/sobremesa_abacaxi.png",
    alt: "Sobremesa de abacaxi grelhado com gelado",
    caption: "A Sobremesa"
  }
];

export default function Galeria() {
  return (
    <section id="galeria" className="py-24 sm:py-32 bg-charcoal-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-terracotta-500 font-medium tracking-[0.2em] text-xs sm:text-sm uppercase mb-3 block">
            A Nossa Atmosfera
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-offwhite">
            Experiência Picanha & Brasa
          </h2>
          <div className="w-12 h-1 bg-terracotta-500 mx-auto mt-4" />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-[4/5] overflow-hidden rounded-sm bg-charcoal-950 border border-charcoal-800"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-charcoal-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 z-10" />
              <div className="absolute bottom-6 left-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-20">
                <span className="text-[10px] text-gold-500 font-semibold tracking-widest uppercase block mb-1">
                  Picanha & Brasa
                </span>
                <h4 className="font-serif text-lg font-medium text-offwhite">
                  {image.caption}
                </h4>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-charcoal-950/60 border border-charcoal-800 px-4 py-2 rounded-full mb-4">
            <Star className="w-4 h-4 text-gold-500 fill-gold-500" />
            <span className="text-xs font-semibold text-offwhite uppercase tracking-widest">
              4.9/5 no Google Reviews
            </span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-offwhite">
            A Opinião dos Nossos Clientes
          </h3>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-charcoal-950/50 border border-charcoal-800/80 p-8 rounded-sm hover:border-charcoal-800 transition-colors duration-300 relative flex flex-col justify-between"
            >
              {/* Icon marker */}
              <div className="absolute top-8 right-8 opacity-[0.03] pointer-events-none">
                <MessageSquare className="w-16 h-16 text-offwhite" />
              </div>

              <div>
                {/* Stars */}
                <div className="flex space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold-500 fill-gold-500" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-muted-gray text-sm leading-relaxed font-light italic mb-6">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
              </div>

              {/* Author & Date */}
              <div className="border-t border-charcoal-800/60 pt-4 flex items-center justify-between">
                <span className="font-serif text-sm font-semibold text-offwhite">
                  {testimonial.author}
                </span>
                <span className="text-[10px] text-muted-gray/60 uppercase tracking-wider">
                  {testimonial.date}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
