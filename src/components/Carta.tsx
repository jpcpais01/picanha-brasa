"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Flame, Info, Eye } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  tag?: string;
  image?: string;
}

const menuData: Record<string, MenuItem[]> = {
  entradas: [
    {
      id: "ent-1",
      name: "Chouriço Assado na Brasa",
      price: 9.50,
      description: "Chouriço artesanal de porco preto assado na mesa, servido com broa de milho tostada.",
      tag: "Especialidade",
      image: "/assets/entrada_chourico.png"
    },
    {
      id: "ent-2",
      name: "Pão de Queijo do Chef",
      price: 4.50,
      description: "Pãezinhos de queijo caseiros crocantes por fora, feitos com queijo da Serra da Estrela curado."
    },
    {
      id: "ent-3",
      name: "Carpaccio de Picanha Fumada",
      price: 12.50,
      description: "Fatias finas de picanha fumada em madeira de cerejeira, rúcula selvagem, lascas de queijo e azeite trufado."
    }
  ],
  picanha: [
    {
      id: "pic-1",
      name: "Picanha de Ouro Premium (300g)",
      price: 24.50,
      description: "O nosso corte de assinatura grelhado no ponto exato sobre carvão de carvalho, salpicado com flor de sal.",
      tag: "Especialidade",
      image: "/assets/picanha_fatiada.png"
    },
    {
      id: "pic-2",
      name: "Picanha Dry-Aged 45 Dias (300g)",
      price: 29.50,
      description: "Corte selecionado submetido a 45 dias de maturação a seco, revelando sabor intenso e tenrura inigualável."
    },
    {
      id: "pic-3",
      name: "Tábua Picanha & Brasa (600g para Dois)",
      price: 46.00,
      description: "Uma generosa partilha de picanha fatiada acompanhada por legumes grelhados com azeite de alho."
    }
  ],
  acompanhamentos: [
    {
      id: "aco-1",
      name: "Farofa de Manteiga e Bacon",
      price: 3.50,
      description: "Mandioca torrada lentamente em manteiga artesanal com cubos crocantes de bacon e salsa."
    },
    {
      id: "aco-2",
      name: "Feijão Preto à Antiga",
      price: 4.00,
      description: "Cozinhado em panela de barro com carnes fumadas e tempero tradicional."
    },
    {
      id: "aco-3",
      name: "Batata Frita Caseira com Alecrim",
      price: 4.50,
      description: "Batatas rústicas fritas com casca, finalizadas com alecrim fresco e sal fumado."
    },
    {
      id: "aco-4",
      name: "Arroz de Alho Solto",
      price: 3.50,
      description: "Arroz basmati salteado com alho confitado e azeite extra virgem."
    }
  ],
  sobremesas: [
    {
      id: "sob-1",
      name: "Abacaxi Grelhado com Canela",
      price: 6.00,
      description: "Fatias de abacaxi grelhado na brasa com calda de rum velho e gelado de baunilha de Bourbon.",
      tag: "Especialidade",
      image: "/assets/sobremesa_abacaxi.png"
    },
    {
      id: "sob-2",
      name: "Mousse de Chocolate e Flor de Sal",
      price: 5.50,
      description: "Creme aveludado de chocolate 70% cacau, azeite biológico e escamas de flor de sal."
    },
    {
      id: "sob-3",
      name: "Pudim de Caramelo Conventual",
      price: 5.00,
      description: "Receita clássica com gemas de ovos, calda de açúcar queimado e raspa de laranja do Algarve."
    }
  ],
  garrafeira: [
    {
      id: "vin-1",
      name: "Douro Reserva DOC Tinto",
      price: 28.00,
      description: "Vinho encorpado com notas de frutos vermelhos maduros, estágio em carvalho. Ideal para carnes vermelhas."
    },
    {
      id: "vin-2",
      name: "Alentejo Reserva DOC Tinto",
      price: 26.00,
      description: "Equilibrado, com taninos redondos e aromas a especiarias e bagas silvestres."
    },
    {
      id: "vin-3",
      name: "Alvarinho Monção e Melgaço Branco",
      price: 24.50,
      description: "Vinho verde de grande frescura, mineralidade acentuada e notas citrinas florais."
    }
  ]
};

const categories = [
  { id: "entradas", label: "Entradas" },
  { id: "picanha", label: "A Picanha" },
  { id: "acompanhamentos", label: "Acompanhamentos" },
  { id: "sobremesas", label: "Sobremesas" },
  { id: "garrafeira", label: "Garrafeira" }
];

export default function Carta() {
  const [activeCategory, setActiveCategory] = useState("picanha");
  const [previewItem, setPreviewItem] = useState<MenuItem | null>(null);

  return (
    <section id="carta" className="py-24 sm:py-32 bg-charcoal-950 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center mb-16">
          <span className="text-terracotta-500 font-medium tracking-[0.2em] text-xs sm:text-sm uppercase mb-3 block">
            A Nossa Seleção
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-offwhite">
            A Carta
          </h2>
          <div className="w-12 h-1 bg-terracotta-500 mx-auto mt-4" />
        </div>

        {/* Categories Tab Navigation */}
        <div className="flex justify-start md:justify-center overflow-x-auto scrollbar-none border-b border-charcoal-800/80 mb-12 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex space-x-1 sm:space-x-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`text-sm sm:text-base font-medium tracking-wide uppercase px-4 py-3 border-b-2 transition-all duration-300 whitespace-nowrap outline-none ${
                  activeCategory === category.id
                    ? "border-terracotta-500 text-offwhite"
                    : "border-transparent text-muted-gray hover:text-offwhite"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 min-h-[350px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {menuData[activeCategory].map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between p-6 bg-charcoal-900/40 border border-charcoal-800/40 hover:border-charcoal-800 rounded-sm group transition-all duration-300 relative"
                >
                  <div>
                    {/* Item header: Name & Price */}
                    <div className="flex items-baseline justify-between mb-2">
                      <h3 className="font-serif text-lg sm:text-xl font-medium text-offwhite flex items-center gap-2 group-hover:text-gold-500 transition-colors duration-300">
                        {item.name}
                        {item.tag && (
                          <span className="inline-flex items-center gap-1 text-[9px] bg-terracotta-500/10 border border-terracotta-500/20 text-terracotta-500 font-sans font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full shrink-0">
                            <Flame className="w-2.5 h-2.5" />
                            {item.tag}
                          </span>
                        )}
                      </h3>
                      <span className="text-gold-500 font-medium font-serif shrink-0 ml-3">
                        {item.price.toFixed(2)}€
                      </span>
                    </div>

                    {/* Description */}
                    <p className="text-muted-gray text-xs sm:text-sm leading-relaxed font-light mb-4 max-w-[90%]">
                      {item.description}
                    </p>
                  </div>

                  {/* Actions/Previews */}
                  {item.image && (
                    <div className="mt-2 pt-2 border-t border-charcoal-800/50 flex justify-between items-center">
                      <button
                        onClick={() => setPreviewItem(item)}
                        className="text-xs text-gold-500 hover:text-gold-600 transition-colors flex items-center space-x-1.5 focus:outline-none"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Ver Foto</span>
                      </button>
                      <span className="text-[10px] text-muted-gray/60 italic flex items-center gap-1">
                        <Info className="w-3 h-3" /> Toque para pré-visualizar
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Visual Preview Modal/Lightbox for Dish Images */}
        <AnimatePresence>
          {previewItem && previewItem.image && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                exit={{ opacity: 0 }}
                onClick={() => setPreviewItem(null)}
                className="absolute inset-0 bg-charcoal-950"
              />

              {/* Modal Box */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ type: "spring", duration: 0.4 }}
                className="bg-charcoal-900 border border-charcoal-800 rounded-sm overflow-hidden shadow-2xl relative max-w-lg w-full z-10"
              >
                {/* Fixed aspect ratio container to prevent Layout Shifts */}
                <div className="relative w-full aspect-[4/3] bg-charcoal-950">
                  <Image
                    src={previewItem.image}
                    alt={previewItem.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 500px"
                  />
                </div>
                
                {/* Description content */}
                <div className="p-6">
                  <div className="flex justify-between items-baseline mb-2">
                    <h4 className="font-serif text-xl font-semibold text-offwhite">
                      {previewItem.name}
                    </h4>
                    <span className="text-gold-500 font-serif font-semibold">
                      {previewItem.price.toFixed(2)}€
                    </span>
                  </div>
                  <p className="text-muted-gray text-sm leading-relaxed mb-6 font-light">
                    {previewItem.description}
                  </p>
                  <button
                    onClick={() => setPreviewItem(null)}
                    className="w-full bg-charcoal-800 hover:bg-charcoal-700 text-offwhite font-medium text-xs tracking-wider uppercase py-3 rounded-sm transition-colors"
                  >
                    Fechar
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
