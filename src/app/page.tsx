"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Conceito from "@/components/Conceito";
import Carta from "@/components/Carta";
import Galeria from "@/components/Galeria";
import Reservas from "@/components/Reservas";
import Footer from "@/components/Footer";
import { Calendar } from "lucide-react";

export default function Home() {
  const [isReservationsOpen, setIsReservationsOpen] = useState(false);

  return (
    <>
      {/* Navigation Header */}
      <Navbar onOpenReservations={() => setIsReservationsOpen(true)} />
      
      {/* Main Content Layout */}
      <main className="flex-grow">
        {/* Hero Banner Section */}
        <Hero onOpenReservations={() => setIsReservationsOpen(true)} />
        
        {/* Concept / Story Section */}
        <Conceito />
        
        {/* Interactive Menu Section */}
        <Carta />
        
        {/* Photo Gallery & Social Testimonials Section */}
        <Galeria />
      </main>
      
      {/* Footer & Contacts Section */}
      <Footer />

      {/* Floating Sticky Mobile Reservation CTA */}
      <div className="fixed bottom-6 right-6 z-40 md:hidden">
        <button
          onClick={() => setIsReservationsOpen(true)}
          className="bg-terracotta-500 active:bg-terracotta-700 text-white font-bold text-xs uppercase tracking-widest px-5 py-4 rounded-full shadow-2xl border border-terracotta-600/30 flex items-center space-x-2 transition-transform active:scale-95 duration-200"
          aria-label="Reservar Mesa"
        >
          <Calendar className="w-4 h-4 text-gold-500 animate-pulse" />
          <span>Reservar</span>
        </button>
      </div>

      {/* Booking Form Step Modal */}
      <Reservas
        isOpen={isReservationsOpen}
        onClose={() => setIsReservationsOpen(false)}
      />
    </>
  );
}
