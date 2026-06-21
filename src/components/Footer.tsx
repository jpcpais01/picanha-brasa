"use client";

import React from "react";
import { Phone, MessageCircle, MapPin, Clock, ExternalLink, HelpCircle } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contactos" className="bg-charcoal-950 border-t border-charcoal-800/60 pt-24 pb-12 relative overflow-hidden">
      {/* Decorative fire glow */}
      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-full max-w-5xl h-[150px] bg-terracotta-700/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Core Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-charcoal-800/60">
          
          {/* Column 1: Brand & Contact Info */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h3 className="font-serif text-2xl font-semibold tracking-wider text-offwhite mb-2">
                Picanha & Brasa
              </h3>
              <p className="text-xs text-muted-gray tracking-widest uppercase font-medium">
                Lisboa &bull; Chiado
              </p>
            </div>
            
            <p className="text-muted-gray text-sm leading-relaxed font-light">
              Grelhamos histórias sobre o fogo da tradição. O verdadeiro sabor da carne maturada, temperada com sal grosso e paixão.
            </p>

            <div className="space-y-4 pt-2">
              <a
                href="tel:+351213456789"
                className="flex items-center space-x-3 text-offwhite hover:text-gold-500 transition-colors group"
              >
                <div className="bg-charcoal-900 border border-charcoal-800 p-2.5 rounded-sm group-hover:border-gold-500 transition-colors">
                  <Phone className="w-4 h-4 text-terracotta-500" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-gray uppercase tracking-widest font-semibold">Telefone (Reservas)</p>
                  <p className="text-sm font-semibold font-sans">+351 213 456 789</p>
                </div>
              </a>

              <a
                href="https://wa.me/351912345678"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-offwhite hover:text-gold-500 transition-colors group"
              >
                <div className="bg-charcoal-900 border border-charcoal-800 p-2.5 rounded-sm group-hover:border-gold-500 transition-colors">
                  <MessageCircle className="w-4 h-4 text-green-500" />
                </div>
                <div>
                  <p className="text-[10px] text-muted-gray uppercase tracking-widest font-semibold">WhatsApp</p>
                  <p className="text-sm font-semibold font-sans">+351 912 345 678</p>
                </div>
              </a>
            </div>
          </div>

          {/* Column 2: Hours of Operation */}
          <div className="lg:col-span-4 space-y-6">
            <h4 className="font-serif text-lg font-semibold text-offwhite tracking-wide flex items-center gap-2">
              <Clock className="w-4.5 h-4.5 text-terracotta-500" /> Horário de Funcionamento
            </h4>
            
            <div className="space-y-3 text-sm font-light text-muted-gray">
              <div className="flex justify-between border-b border-charcoal-800/40 pb-2">
                <span>Segunda a Quinta-feira</span>
                <span className="font-medium text-offwhite">12:00 - 15:30 &bull; 19:00 - 23:30</span>
              </div>
              <div className="flex justify-between border-b border-charcoal-800/40 pb-2">
                <span>Sexta e Sábado</span>
                <span className="font-medium text-offwhite">12:00 - 16:00 &bull; 19:00 - 00:00</span>
              </div>
              <div className="flex justify-between">
                <span>Domingo</span>
                <span className="font-medium text-offwhite">12:00 - 16:00 (Apenas Almoço)</span>
              </div>
            </div>

            <div className="bg-charcoal-900/60 border border-charcoal-800/60 p-4 rounded-sm">
              <p className="text-xs text-muted-gray leading-relaxed font-light">
                Nota: A cozinha encerra 30 minutos antes do fecho do restaurante. Recomenda-se reserva antecipada, especialmente aos fins de semana.
              </p>
            </div>
          </div>

          {/* Column 3: Styled Location Map */}
          <div className="lg:col-span-4 space-y-6">
            <h4 className="font-serif text-lg font-semibold text-offwhite tracking-wide flex items-center gap-2">
              <MapPin className="w-4.5 h-4.5 text-terracotta-500" /> Onde Estamos
            </h4>

            {/* Styled Map Placeholder */}
            <div className="relative w-full h-[180px] bg-charcoal-900 border border-charcoal-800 rounded-sm overflow-hidden group">
              {/* Map Art Background */}
              <div className="absolute inset-0 bg-neutral-900 flex flex-col items-center justify-center p-6 text-center">
                <MapPin className="w-8 h-8 text-terracotta-500 mb-2 group-hover:scale-110 transition-transform duration-300" />
                <p className="text-sm font-semibold text-offwhite">Rua Garrett, Chiado</p>
                <p className="text-xs text-muted-gray mt-1">1200-203 Lisboa, Portugal</p>
              </div>

              {/* Glass footer in maps card */}
              <div className="absolute bottom-3 left-3 right-3 bg-charcoal-950/80 backdrop-blur-sm border border-charcoal-850 p-2.5 rounded-sm flex justify-between items-center z-10">
                <span className="text-[10px] text-muted-gray font-medium uppercase tracking-wider">Ver no mapa GPS</span>
                <a
                  href="https://maps.google.com/?q=Rua+Garrett+Chiado+Lisboa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-terracotta-500 hover:bg-terracotta-600 text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1.5 rounded-sm flex items-center gap-1 transition-colors"
                >
                  Como Chegar <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Local Compliance and Copyright Footer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-muted-gray/80 font-light">
          
          {/* Left Side: Copyright */}
          <div>
            <p>&copy; {currentYear} Picanha & Brasa. Todos os direitos reservados.</p>
          </div>

          {/* Center/Right Side: Local Compliance Links (pt-PT legal rules) */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <a
              href="https://www.livroreclamacoes.pt"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-500 transition-colors flex items-center gap-1"
            >
              <span>Livro de Reclamações Eletrónico</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="#"
              className="hover:text-gold-500 transition-colors flex items-center gap-1"
            >
              <span>Resolução Alternativa de Litígios (RAL)</span>
              <HelpCircle className="w-3.5 h-3.5" />
            </a>
            <span className="text-muted-gray/40">Contribuinte: PT 512 345 678</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
