"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, CheckCircle2 } from "lucide-react";

interface BookCallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const timeSlots = ["10:00 AM", "11:30 AM", "2:00 PM", "3:30 PM", "5:00 PM"];
const days = [
  { name: "Mon", date: 1 },
  { name: "Tue", date: 2 },
  { name: "Wed", date: 3 },
  { name: "Thu", date: 4 },
  { name: "Fri", date: 5 },
];

export default function BookCallModal({ isOpen, onClose }: BookCallModalProps) {
  const [selectedDay, setSelectedDay] = useState(1);
  const [selectedTime, setSelectedTime] = useState("");
  const [email, setEmail] = useState("");
  const [isBooking, setIsBooking] = useState(false);
  const [isBooked, setIsBooked] = useState(false);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTime) return;
    setIsBooking(true);
    // Simulate booking API
    setTimeout(() => {
      setIsBooking(false);
      setIsBooked(true);
      setTimeout(() => {
        setIsBooked(false);
        setSelectedTime("");
        setEmail("");
        onClose();
      }, 2500);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0F0F0F]/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-lg glass rounded-2xl overflow-hidden border border-white/10 shadow-2xl z-10 bg-[#161616]/95"
          >
            {/* Glow */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-white/5">
              <div>
                <h3 className="text-xl font-bold text-white font-sans">Book a Discovery Strategy Call</h3>
                <p className="text-xs text-white/50 mt-1">15-minute alignment call with NUVIXO experts.</p>
              </div>
              <button
                onClick={onClose}
                className="text-white/60 hover:text-white p-2 rounded-full hover:bg-white/5 transition-all duration-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {isBooked ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-16 h-16 bg-green-500/10 border border-green-500/30 rounded-full flex items-center justify-center mb-4 text-green-500">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-bold text-white">Call Booked!</h4>
                  <p className="text-sm text-white/60 max-w-xs mt-2">
                    Confirmation email and calendar invite sent to <span className="text-blue-400">{email}</span>. We look forward to talking soon!
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleBook} className="space-y-6">
                  {/* Date Selector */}
                  <div>
                    <span className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-3">
                      Select Date (June 2026)
                    </span>
                    <div className="grid grid-cols-5 gap-2">
                      {days.map((day) => (
                        <button
                          key={day.date}
                          type="button"
                          onClick={() => setSelectedDay(day.date)}
                          className={`p-3 rounded-xl border flex flex-col items-center transition-all duration-200 ${
                            selectedDay === day.date
                              ? "bg-white text-black border-white"
                              : "bg-white/5 border-white/10 hover:border-white/20 text-white"
                          }`}
                        >
                          <span className="text-[10px] uppercase font-bold opacity-60">{day.name}</span>
                          <span className="text-lg font-bold mt-1">{day.date}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Time Slot Selector */}
                  <div>
                    <span className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-3">
                      Select Timeslot (Your Local Time)
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all duration-200 ${
                            selectedTime === slot
                              ? "bg-blue-500 border-blue-500 text-white"
                              : "bg-white/5 border-white/10 hover:border-white/20 text-white/80"
                          }`}
                        >
                          <Clock className="w-3.5 h-3.5" />
                          <span>{slot}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">
                      Your Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all duration-200"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isBooking || !selectedTime || !email}
                    className="w-full bg-white hover:bg-white/90 disabled:bg-white/30 text-black font-semibold rounded-xl py-3 px-4 flex items-center justify-center gap-2 hover:gap-3 transition-all duration-300 disabled:cursor-not-allowed"
                  >
                    {isBooking ? (
                      <span className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Calendar className="w-4 h-4" />
                        <span>Confirm Appointment</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
