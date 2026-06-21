"use client";

import React, { useState } from "react";
import { X, Calendar, Users, Clock, ArrowRight, ArrowLeft, CheckCircle2, Phone, Mail, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ReservasProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Reservas({ isOpen, onClose }: ReservasProps) {
  const [step, setStep] = useState(1);
  
  // Form State
  const [guests, setGuests] = useState("2");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  // Validation States
  const [errors, setErrors] = useState<Record<string, string>>({});

  const timeSlots = {
    almoco: ["12:00", "12:30", "13:00", "13:30", "14:00", "14:30"],
    jantar: ["19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00"]
  };

  const handleNextStep = () => {
    const newErrors: Record<string, string> = {};
    if (step === 1) {
      if (!date) newErrors.date = "Por favor, selecione uma data.";
      if (!time) newErrors.time = "Por favor, escolha um horário.";
      
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
      setErrors({});
      setStep(2);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    
    if (!name.trim()) newErrors.name = "O nome é obrigatório.";
    if (!phone.trim()) {
      newErrors.phone = "O telemóvel é obrigatório.";
    } else if (!/^[9][1236][0-9]{7}$|^[2][1-9][0-9]{7}$/.test(phone.replace(/\s/g, ""))) {
      newErrors.phone = "Número de telemóvel português inválido (deve ter 9 dígitos).";
    }
    if (!email.trim()) {
      newErrors.email = "O email é obrigatório.";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email inválido.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    // Simulate API Call
    setStep(3);
  };

  const resetForm = () => {
    setStep(1);
    setGuests("2");
    setDate("");
    setTime("");
    setName("");
    setPhone("");
    setEmail("");
    setNotes("");
    setErrors({});
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-charcoal-950/90 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="bg-charcoal-900 border border-charcoal-800/80 rounded-sm shadow-2xl relative w-full max-w-xl z-10 overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-charcoal-800/60 bg-charcoal-950/40">
              <h3 className="font-serif text-xl font-bold text-offwhite tracking-wide">
                Reservar Mesa
              </h3>
              <button
                onClick={handleClose}
                className="text-muted-gray hover:text-offwhite p-1 rounded-full transition-colors focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Progress Bar */}
            {step < 3 && (
              <div className="w-full h-1 bg-charcoal-950 relative">
                <div
                  className="h-full bg-terracotta-500 transition-all duration-300"
                  style={{ width: `${step === 1 ? 50 : 100}%` }}
                />
              </div>
            )}

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {step === 1 && (
                <div className="space-y-6">
                  {/* Step 1 Title */}
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-gold-500 mb-2">
                      Passo 1 de 2: Detalhes da Reserva
                    </h4>
                    <p className="text-xs text-muted-gray">
                      Selecione o número de convidados, data e hora da sua preferência.
                    </p>
                  </div>

                  {/* Guests Selector */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-widest text-offwhite flex items-center gap-2">
                      <Users className="w-3.5 h-3.5 text-terracotta-500" /> Número de Pessoas
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full bg-charcoal-950 border border-charcoal-800 text-offwhite text-sm rounded-sm px-4 py-3 focus:border-terracotta-500 focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? "Pessoa" : "Pessoas"}
                        </option>
                      ))}
                      <option value="10+">Mais de 10 Pessoas (Contacto Direto)</option>
                    </select>
                  </div>

                  {/* Date Picker */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-widest text-offwhite flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-terracotta-500" /> Data
                    </label>
                    <input
                      type="date"
                      min={new Date().toISOString().split("T")[0]}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-charcoal-950 border border-charcoal-800 text-offwhite text-sm rounded-sm px-4 py-3 focus:border-terracotta-500 focus:outline-none"
                    />
                    {errors.date && (
                      <p className="text-red-500 text-xs mt-1">{errors.date}</p>
                    )}
                  </div>

                  {/* Time Slots */}
                  <div className="space-y-3">
                    <label className="text-xs font-semibold uppercase tracking-widest text-offwhite flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-terracotta-500" /> Horários Disponíveis
                    </label>
                    
                    {/* Lunch slots */}
                    <div className="space-y-1">
                      <span className="text-[10px] text-muted-gray uppercase font-semibold tracking-wider">Almoço</span>
                      <div className="grid grid-cols-4 gap-2">
                        {timeSlots.almoco.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTime(slot)}
                            className={`py-2 text-xs font-medium rounded-sm border transition-all ${
                              time === slot
                                ? "bg-terracotta-500 border-terracotta-500 text-white"
                                : "bg-charcoal-950 border-charcoal-800 text-offwhite hover:border-muted-gray"
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Dinner slots */}
                    <div className="space-y-1 pt-2">
                      <span className="text-[10px] text-muted-gray uppercase font-semibold tracking-wider">Jantar</span>
                      <div className="grid grid-cols-4 gap-2">
                        {timeSlots.jantar.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTime(slot)}
                            className={`py-2 text-xs font-medium rounded-sm border transition-all ${
                              time === slot
                                ? "bg-terracotta-500 border-terracotta-500 text-white"
                                : "bg-charcoal-950 border-charcoal-800 text-offwhite hover:border-muted-gray"
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                    {errors.time && (
                      <p className="text-red-500 text-xs mt-1">{errors.time}</p>
                    )}
                  </div>

                  {/* Step 1 Footer CTA */}
                  <div className="pt-4 border-t border-charcoal-800/60">
                    <button
                      onClick={handleNextStep}
                      className="w-full bg-terracotta-500 hover:bg-terracotta-600 text-white font-medium text-sm tracking-wider uppercase py-3.5 rounded-sm flex items-center justify-center space-x-2 transition-colors focus:outline-none"
                    >
                      <span>Seguinte</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Step 2 Title */}
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-gold-500 mb-2">
                      Passo 2 de 2: Informações de Contacto
                    </h4>
                    <p className="text-xs text-muted-gray">
                      Preencha os seus dados para confirmar a reserva da mesa.
                    </p>
                  </div>

                  {/* Nome Completo */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-widest text-offwhite flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-terracotta-500" /> Nome Completo
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: João Silva"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-charcoal-950 border border-charcoal-800 text-offwhite text-sm rounded-sm px-4 py-3 focus:border-terracotta-500 focus:outline-none"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Telemóvel */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-widest text-offwhite flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-terracotta-500" /> Telemóvel
                    </label>
                    <input
                      type="tel"
                      placeholder="Ex: 912 345 678"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-charcoal-950 border border-charcoal-800 text-offwhite text-sm rounded-sm px-4 py-3 focus:border-terracotta-500 focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-widest text-offwhite flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-terracotta-500" /> Email
                    </label>
                    <input
                      type="email"
                      placeholder="Ex: joaosilva@email.pt"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-charcoal-950 border border-charcoal-800 text-offwhite text-sm rounded-sm px-4 py-3 focus:border-terracotta-500 focus:outline-none"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* Notas / Observações */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase tracking-widest text-offwhite">
                      Observações Especiais (Opcional)
                    </label>
                    <textarea
                      placeholder="Indique restrições alimentares, celebrações ou preferências de mesa..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={3}
                      className="w-full bg-charcoal-950 border border-charcoal-800 text-offwhite text-sm rounded-sm px-4 py-3 focus:border-terracotta-500 focus:outline-none resize-none"
                    />
                  </div>

                  {/* Step 2 Footer Buttons */}
                  <div className="pt-4 border-t border-charcoal-800/60 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="w-1/3 border border-charcoal-800 hover:border-muted-gray bg-transparent text-offwhite font-medium text-sm tracking-wider uppercase py-3.5 rounded-sm flex items-center justify-center space-x-2 transition-colors focus:outline-none"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Voltar</span>
                    </button>
                    <button
                      type="submit"
                      className="w-2/3 bg-terracotta-500 hover:bg-terracotta-600 text-white font-medium text-sm tracking-wider uppercase py-3.5 rounded-sm flex items-center justify-center space-x-2 transition-colors focus:outline-none"
                    >
                      <span>Confirmar Reserva</span>
                    </button>
                  </div>
                </form>
              )}

              {step === 3 && (
                <div className="py-8 text-center space-y-6 flex flex-col items-center">
                  <div className="bg-green-500/10 border border-green-500/25 p-4 rounded-full">
                    <CheckCircle2 className="w-12 h-12 text-green-500" />
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-serif text-2xl font-bold text-offwhite">
                      Mesa Reservada!
                    </h4>
                    <p className="text-sm text-muted-gray max-w-sm mx-auto">
                      A sua solicitação de reserva foi registada. Enviámos um email de confirmação para <strong className="text-offwhite">{email}</strong>.
                    </p>
                  </div>

                  {/* Receipt Summary */}
                  <div className="w-full max-w-sm bg-charcoal-950 border border-charcoal-800/60 p-5 rounded-sm text-left text-sm space-y-3 font-light">
                    <div className="flex justify-between border-b border-charcoal-800/40 pb-2">
                      <span className="text-muted-gray">Cliente:</span>
                      <span className="font-medium text-offwhite">{name}</span>
                    </div>
                    <div className="flex justify-between border-b border-charcoal-800/40 pb-2">
                      <span className="text-muted-gray">Pessoas:</span>
                      <span className="font-medium text-offwhite">{guests} convidados</span>
                    </div>
                    <div className="flex justify-between border-b border-charcoal-800/40 pb-2">
                      <span className="text-muted-gray">Data:</span>
                      <span className="font-medium text-offwhite">
                        {date.split("-").reverse().join("/")}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-gray">Horário:</span>
                      <span className="font-medium text-offwhite">{time}</span>
                    </div>
                  </div>

                  <div className="pt-4 w-full max-w-sm">
                    <button
                      onClick={handleClose}
                      className="w-full bg-terracotta-500 hover:bg-terracotta-600 text-white font-medium text-sm tracking-wider uppercase py-3.5 rounded-sm transition-colors focus:outline-none"
                    >
                      Fechar Janela
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
