/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Booking, TravelPackage, Guide } from '../types';
import { CheckCircle, Calendar, MapPin, User, ArrowRight, ShieldCheck, Clock } from 'lucide-react';

interface BookingFlowProps {
  type: 'guide' | 'package';
  item: Guide | TravelPackage;
  onConfirm: (details: any) => void;
  onCancel: () => void;
}

export const BookingFlow = ({ type, item, onConfirm, onCancel }: BookingFlowProps) => {
  const [step, setStep] = useState<'checkout' | 'confirmation'>('checkout');
  const [formData, setFormData] = useState({
    nationality: '',
    pickupLocation: '',
    arrivalTime: '',
    emergencyContact: '',
    date: '',
    foodPreference: 'Standard',
    guideLanguage: 'English'
  });

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('confirmation');
  };

  if (step === 'confirmation') {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-10">
        <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center text-green-500 shadow-inner">
          <CheckCircle className="w-12 h-12" />
        </div>
        <div className="space-y-4">
          <Badge className="bg-green-500 text-white italic">SESSION CONFIRMED</Badge>
          <h2 className="text-6xl font-serif">India awaits you!</h2>
          <p className="text-xl text-natural-muted font-light max-w-lg mx-auto">
            Your booking for {type === 'guide' ? (item as Guide).name : (item as TravelPackage).title} is secured. A detailed itinerary has been sent to your email.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 w-full max-w-3xl pt-10">
           <div className="p-8 bg-white rounded-3xl border border-natural-border flex flex-col items-center gap-4">
             <Calendar className="w-6 h-6 text-natural-accent" />
             <div className="flex flex-col">
               <span className="text-[10px] font-bold uppercase tracking-widest text-natural-muted">Date</span>
               <span className="text-lg font-serif">May 15th, 2026</span>
             </div>
           </div>
           <div className="p-8 bg-white rounded-3xl border border-natural-border flex flex-col items-center gap-4">
             <MapPin className="w-6 h-6 text-natural-accent" />
             <div className="flex flex-col">
               <span className="text-[10px] font-bold uppercase tracking-widest text-natural-muted">Location</span>
               <span className="text-lg font-serif">{item.city}</span>
             </div>
           </div>
           <div className="p-8 bg-white rounded-3xl border border-natural-border flex flex-col items-center gap-4">
             <ShieldCheck className="w-6 h-6 text-natural-accent" />
             <div className="flex flex-col">
               <span className="text-[10px] font-bold uppercase tracking-widest text-natural-muted">Booking Reference</span>
               <span className="text-lg font-serif font-bold italic">TF-492-BX</span>
             </div>
           </div>
        </div>
        <button 
          onClick={onCancel}
          className="px-12 py-5 bg-natural-text text-white rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-black transition-colors"
        >
          Go to My Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-24">
      <div className="space-y-12">
        <div className="space-y-6">
          <Badge className="bg-natural-accent text-white">CHECKOUT</Badge>
          <h2 className="text-5xl font-serif italic leading-tight">Secure your journey.</h2>
          <p className="text-natural-muted text-lg max-w-sm">Please provide your details for smooth airport pickup and coordination.</p>
        </div>

        <form onSubmit={handlePay} className="grid grid-cols-2 gap-8">
           <div className="col-span-2 space-y-3">
             <label className="text-[10px] font-bold uppercase tracking-widest text-natural-muted">Passport Country / Nationality</label>
             <input required type="text" placeholder="e.g. United Kingdom" className="w-full p-5 bg-white rounded-2xl border border-natural-border outline-none focus:border-natural-accent transition-colors" />
           </div>
           <div className="space-y-3">
             <label className="text-[10px] font-bold uppercase tracking-widest text-natural-muted">Arrival Date</label>
             <input required type="date" className="w-full p-5 bg-white rounded-2xl border border-natural-border outline-none focus:border-natural-accent transition-colors" />
           </div>
           <div className="space-y-3">
             <label className="text-[10px] font-bold uppercase tracking-widest text-natural-muted">Arrival Time</label>
             <input required type="time" className="w-full p-5 bg-white rounded-2xl border border-natural-border outline-none focus:border-natural-accent transition-colors" />
           </div>
           <div className="space-y-3">
             <label className="text-[10px] font-bold uppercase tracking-widest text-natural-muted">Travelers</label>
             <select className="w-full p-5 bg-white rounded-2xl border border-natural-border outline-none focus:border-natural-accent transition-colors">
               <option>1 Adult</option>
               <option>2 Adults</option>
               <option>3 Adults</option>
               <option>Family (4+)</option>
             </select>
           </div>
           <div className="space-y-3">
             <label className="text-[10px] font-bold uppercase tracking-widest text-natural-muted">Luggage Count</label>
             <input type="number" min="0" placeholder="0" className="w-full p-5 bg-white rounded-2xl border border-natural-border outline-none focus:border-natural-accent transition-colors" />
           </div>
           <div className="col-span-2 space-y-3">
             <label className="text-[10px] font-bold uppercase tracking-widest text-natural-muted">Pickup Location / Flight No.</label>
             <input required type="text" placeholder="e.g. Flight BA143 (IGI Terminal 3)" className="w-full p-5 bg-white rounded-2xl border border-natural-border outline-none focus:border-natural-accent transition-colors" />
           </div>
           <div className="col-span-2 space-y-3">
             <label className="text-[10px] font-bold uppercase tracking-widest text-natural-muted">Pickup Signboard Name</label>
             <input required type="text" placeholder="e.g. MR. JAMES WILSON" className="w-full p-5 bg-white rounded-2xl border border-natural-border outline-none focus:border-natural-accent transition-colors" />
           </div>
           <div className="space-y-3">
             <label className="text-[10px] font-bold uppercase tracking-widest text-natural-muted">WhatsApp Number</label>
             <input required type="tel" placeholder="+44 7XXX XXXXXX" className="w-full p-5 bg-white rounded-2xl border border-natural-border outline-none focus:border-natural-accent transition-colors" />
           </div>
           <div className="space-y-3">
             <label className="text-[10px] font-bold uppercase tracking-widest text-natural-muted">Emergency Contact</label>
             <input required type="tel" placeholder="+44 20 XXXX XXXX" className="w-full p-5 bg-white rounded-2xl border border-natural-border outline-none focus:border-natural-accent transition-colors" />
           </div>
           
           <div className="col-span-2 pt-6">
             <div className="p-8 bg-natural-secondary text-white rounded-3xl border border-natural-border space-y-4">
                <div className="flex items-center gap-4">
                  <User className="w-6 h-6 text-natural-accent" />
                  <div>
                    <h4 className="text-sm font-serif italic">Your driver will meet you at arrivals</h4>
                    <p className="text-[10px] opacity-70 uppercase tracking-widest">Holding a signboard with your name.</p>
                  </div>
                </div>
             </div>
           </div>

           <div className="col-span-2 pt-10">
             <div className="p-8 bg-natural-secondary/5 rounded-3xl border border-natural-border space-y-6">
                <div className="flex items-center gap-4 text-natural-muted text-sm italic">
                  <ShieldCheck className="w-5 h-5 text-natural-accent" />
                  Final payments are secured by bank-grade encryption.
                </div>
                <div className="flex items-center gap-4 text-natural-muted text-sm italic">
                  <Clock className="w-5 h-5 text-natural-accent" />
                  Free cancellation up to 48 hours before pickup.
                </div>
             </div>
           </div>

           <div className="col-span-2 pt-10">
             <button type="submit" className="w-full py-6 bg-natural-accent text-white rounded-[2rem] text-xl font-bold hover:bg-natural-accent-hover transition-all shadow-xl shadow-natural-accent/20 flex items-center justify-center gap-4">
               Pay & Confirm Booking <ArrowRight className="w-5 h-5" />
             </button>
           </div>
        </form>
      </div>

      <div className="space-y-12 shrink-0">
        <div className="bg-white p-12 rounded-[3.5rem] border border-natural-border shadow-natural sticky top-12">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-natural-muted mb-8">Booking Summary</h3>
          
          <div className="flex gap-6 mb-10">
            <div className="w-24 h-24 rounded-3xl overflow-hidden shrink-0 shadow-lg">
              <img src={'photo' in item ? item.photo : item.image} className="w-full h-full object-cover" />
            </div>
            <div className="space-y-1 pt-2">
              <h4 className="text-xl font-serif italic text-natural-accent">{'name' in item ? item.name : item.title}</h4>
              <div className="flex items-center gap-2 text-natural-muted font-medium text-xs">
                 <MapPin className="w-3 h-3" /> {item.city}
              </div>
            </div>
          </div>

          <div className="space-y-6 pt-10 border-t border-natural-border">
             <div className="flex justify-between items-center text-sm">
                <span className="text-natural-muted font-medium">Service Type</span>
                <span className="text-natural-text font-bold uppercase tracking-widest text-[10px]">{type}</span>
             </div>
             <div className="flex justify-between items-center text-sm">
                <span className="text-natural-muted font-medium">Platform Fee</span>
                <span className="text-natural-text font-bold italic font-serif">₹12</span>
             </div>
             <div className="flex justify-between items-center text-sm">
                <span className="text-natural-muted font-medium">Airport Handling</span>
                <span className="text-natural-accent font-bold uppercase tracking-widest text-[8px]">FREE</span>
             </div>
             
             <div className="pt-8 mt-10 border-t-2 border-natural-base flex justify-between items-end">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-natural-muted mb-1">Total Payable</span>
                  <span className="text-5xl font-serif italic text-natural-text">₹{type === 'guide' ? (item as Guide).dailyRate : (item as TravelPackage).price}</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Badge = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <span className={`px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full shadow-sm ${className}`}>
    {children}
  </span>
);
