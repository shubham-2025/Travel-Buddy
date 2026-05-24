/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  ChevronRight, 
  ShieldCheck, 
  PlaneTakeoff, 
  CreditCard, 
  Headphones, 
  UserCheck 
} from 'lucide-react';
import { TravelPackage, Guide } from '../types';

interface HomeProps {
  onExplorePackages: () => void;
  onBookGuide: () => void;
  featuredPackages: TravelPackage[];
  onSelectPackage: (pkg: TravelPackage) => void;
}

export const Home = ({ onExplorePackages, onBookGuide, featuredPackages, onSelectPackage }: HomeProps) => {
  const handleHeroVideoTimeUpdate: React.ReactEventHandler<HTMLVideoElement> = (event) => {
    const video = event.currentTarget;

    // Keep the hero loop focused on the first 10 seconds for a snappier background.
    if (video.currentTime >= 10) {
      video.currentTime = 0.15;
      if (video.paused) {
        void video.play().catch(() => undefined);
      }
    }
  };

  return (
    <div className="space-y-32 pb-20">
      {/* Hero Section */}
      <section className="relative left-1/2 right-1/2 -mt-16 w-screen -translate-x-1/2 overflow-hidden pt-10 pb-8 md:pt-14 lg:min-h-[88vh] lg:pb-28">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video
            autoPlay
            muted
            playsInline
            preload="metadata"
            poster="https://images.unsplash.com/photo-1524492707947-2f85a64b67ad?auto=format&fit=crop&q=80&w=2000"
            onTimeUpdate={handleHeroVideoTimeUpdate}
            className="h-full w-full scale-105 object-cover"
          >
            <source src="/hero-india.mp4" type="video/mp4" />
            <img
              src="https://images.unsplash.com/photo-1524492707947-2f85a64b67ad?auto=format&fit=crop&q=80&w=2000"
              className="h-full w-full object-cover"
              alt="India Background"
            />
          </video>
          <div className="absolute inset-0 bg-gradient-to-br from-black/78 via-black/55 to-black/68" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(227,114,34,0.32),transparent_46%)]" />
        </div>
        
        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
          <div className="space-y-10 px-2 py-14 md:space-y-12 md:px-8 md:py-20 lg:py-24">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <span className="inline-block rounded-full border border-[#f4d089]/45 bg-[#2f1f0c]/55 px-6 py-2 text-[10px] font-bold uppercase tracking-[0.3em] text-[#ffe7b0] backdrop-blur-md">
                The Ultimate India Arrival Concierge
              </span>
              <h1 className="text-5xl leading-[1.02] text-[#ffe3a8] drop-shadow-[0_12px_32px_rgba(0,0,0,0.55)] md:text-8xl lg:text-9xl">
                Land in India. <br />
                <span className="font-light italic text-[#fff0cb]">We handle <span className="text-natural-accent">everything</span> else.</span>
              </h1>
              <p className="mx-auto max-w-3xl text-lg font-light leading-relaxed text-[#fff2d4]/90 md:text-2xl">
                Book complete India travel packages with airport pickup, verified local guides, hotel stay, food, transport, attractions, and final drop.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-col justify-center gap-4 pt-4 md:flex-row md:gap-6 md:pt-6"
            >
              <button
                onClick={onExplorePackages}
                className="w-full rounded-2xl bg-natural-accent px-8 py-5 text-base font-bold text-white shadow-xl transition-all hover:-translate-y-1 hover:bg-natural-accent-hover active:scale-95 md:w-auto md:px-12 md:py-6 md:text-lg"
              >
                Explore Packages
              </button>
              <button
                onClick={onBookGuide}
                className="w-full rounded-2xl border border-[#f9d9a1]/40 bg-[#fff4dc] px-8 py-5 text-base font-bold text-[#4f2f10] shadow-xl transition-all hover:-translate-y-1 hover:bg-[#ffefcf] active:scale-95 md:w-auto md:px-12 md:py-6 md:text-lg"
              >
                Book Local Guide
              </button>
            </motion.div>
          </div>

          {/* Global Search Bar */}
          <div className="z-20 mt-6 w-full px-0 lg:absolute lg:-bottom-20 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2">
            <div className="grid grid-cols-1 items-center gap-4 rounded-[2.5rem] bg-white p-4 shadow-2xl md:grid-cols-2 md:p-6 lg:grid-cols-4">
              <div className="rounded-[1.8rem] border border-gray-100 px-5 py-4 md:border-0 md:border-r md:rounded-none md:px-6 md:py-0">
                <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-natural-muted">Destination</label>
                <div className="flex items-center gap-3">
                  <Search className="h-4 w-4 text-natural-accent" />
                  <input type="text" placeholder="Where in India?" className="w-full bg-transparent text-sm font-medium outline-none" />
                </div>
              </div>
              <div className="rounded-[1.8rem] border border-gray-100 px-5 py-4 md:border-0 lg:border-r lg:rounded-none lg:px-6 lg:py-0">
                <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-natural-muted">Dates</label>
                <input type="date" className="w-full bg-transparent text-sm font-medium outline-none" />
              </div>
              <div className="rounded-[1.8rem] border border-gray-100 px-5 py-4 md:border-0 lg:border-r lg:rounded-none lg:px-6 lg:py-0">
                <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-natural-muted">Travelers</label>
                <select className="w-full bg-transparent text-sm font-medium outline-none">
                  <option>1 Adult</option>
                  <option>2 Adults</option>
                  <option>Family (4+)</option>
                </select>
              </div>
              <div className="px-2">
                <button className="h-14 w-full rounded-2xl bg-natural-text text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-black">
                  Find My Trip
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="pt-20">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          {[
            { icon: PlaneTakeoff, text: "Airport Pickup Included" },
            { icon: UserCheck, text: "Verified Local Guides" },
            { icon: CreditCard, text: "Secure Payments" },
            { icon: Headphones, text: "24/7 WhatsApp Support" },
            { icon: ShieldCheck, text: "Foreign Tourist Friendly" },
            { icon: ShieldCheck, text: "No Hidden Charges" },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center space-y-4 group">
              <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center shadow-sm border border-natural-border group-hover:bg-natural-accent group-hover:text-white transition-all duration-500">
                <item.icon className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-natural-muted leading-relaxed">{item.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="bg-white rounded-[4rem] p-16 md:p-24 shadow-sm border border-natural-border">
        <div className="max-w-xl mx-auto text-center mb-20">
          <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-natural-accent mb-4">EASY PLANNING</h2>
          <h2 className="text-4xl md:text-5xl font-serif">Seamless travel, <br/><span className="italic">defined.</span></h2>
        </div>
        
        <div className="grid md:grid-cols-5 gap-12 relative">
          <div className="hidden md:block absolute top-[2.5rem] left-[10%] right-[10%] h-[1px] bg-natural-border dashed z-0" />
          {[
            { step: 1, title: "Destination", desc: "Choose your city" },
            { step: 2, title: "Booking", desc: "Pick package or guide" },
            { step: 3, title: "Payment", desc: "Pay securely online" },
            { step: 4, title: "Pickup", desc: "Airport meet & greet" },
            { step: 5, title: "Experience", desc: "Enjoy your Indian story" },
          ].map((s, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center space-y-6">
              <div className="w-12 h-12 bg-natural-base rounded-full border-4 border-white shadow-md flex items-center justify-center font-serif italic text-xl font-bold">
                {s.step}
              </div>
              <div className="space-y-2">
                <h4 className="text-lg font-serif">{s.title}</h4>
                <p className="text-xs text-natural-muted uppercase tracking-widest">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Packages */}
      <section className="space-y-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-natural-border pb-10">
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-natural-accent">SIGNATURE JOURNEYS</h2>
            <h2 className="text-5xl font-serif">Featured Experiences</h2>
          </div>
          <button 
            onClick={onExplorePackages}
            className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-natural-text group"
          >
            View all collections <ChevronRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {featuredPackages.map((pkg) => (
            <motion.div 
              key={pkg.id}
              whileHover={{ y: -12 }}
              onClick={() => onSelectPackage(pkg)}
              className="bg-white rounded-[3.5rem] overflow-hidden shadow-sm border border-natural-border group cursor-pointer flex flex-col h-full"
            >
              <div className="relative h-80 m-4 rounded-[2.8rem] overflow-hidden">
                <img src={pkg.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]" />
                <div className="absolute top-8 left-8">
                  <span className="px-6 py-2 bg-white/90 backdrop-blur rounded-full text-[10px] font-bold uppercase tracking-widest shadow-xl">
                    {pkg.durationDays} Days
                  </span>
                </div>
              </div>
              <div className="p-10 pt-4 flex-1 flex flex-col justify-between">
                <div className="space-y-6">
                  <h3 className="text-3xl font-serif leading-tight">{pkg.title}</h3>
                  <p className="text-natural-muted text-sm leading-relaxed line-clamp-2 italic font-serif opacity-80">{pkg.description}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {pkg.highlights.slice(0, 3).map(h => (
                      <span key={h} className="text-[8px] font-bold text-natural-muted uppercase tracking-widest border border-natural-border px-4 py-1.5 rounded-full">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-12 flex items-center justify-between border-t border-natural-base mt-auto">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-natural-muted mb-1">Starting from</span>
                    <span className="text-4xl font-serif italic text-natural-accent">₹{pkg.price}</span>
                  </div>
                  <div className="w-14 h-14 bg-natural-base rounded-2xl flex items-center justify-center text-natural-accent group-hover:bg-natural-accent group-hover:text-white transition-all duration-500 shadow-sm">
                    <ChevronRight className="w-6 h-6" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Safety & Trust */}
      <section className="grid md:grid-cols-2 gap-12 md:gap-24 items-center p-12 md:p-20 bg-natural-text rounded-[5rem] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-natural-accent/10 rounded-full blur-[120px] -mr-40 -mt-40" />
        
        <div className="space-y-10 relative z-10">
          <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-natural-accent px-4 py-2 border border-natural-accent/30 rounded-full inline-block">SAFETY FIRST</h2>
          <h2 className="text-5xl md:text-6xl font-serif">Your haven <br/><span className="italic">in India.</span></h2>
          <p className="text-xl text-white/70 font-light leading-relaxed max-w-lg">
            We prioritize the safety and comfort of our foreign guests above all. Every journey is designed to be transparent, secure, and respectful.
          </p>
          <div className="grid gap-8 pt-6">
            {[
              { title: "Verified Professionals", desc: "Identity and background checks for all partners." },
              { title: "Emergency Support", desc: "24/7 dedicated helpline for on-trip assistance." },
              { title: "Transparent Pricing", desc: "No hidden costs. Everything you see is what you pay." },
            ].map((f, i) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <CheckCircle className="w-5 h-5 text-natural-accent" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg font-serif italic">{f.title}</h4>
                  <p className="text-sm text-white/50">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="relative z-10 group">
          <div className="aspect-square rounded-[4rem] overflow-hidden shadow-2xl relative">
            <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[3s]" />
          </div>
          <div className="absolute -bottom-10 -left-10 bg-natural-accent p-12 rounded-[3.5rem] shadow-xl max-w-xs">
             <div className="flex gap-1 mb-4 text-white">
               {[1,2,3,4,5].map(s => <Search key={s} className="w-3 h-3 fill-current" />)}
             </div>
             <p className="text-lg font-serif italic text-white leading-relaxed">
               "The most seamless trip I've ever had. Travel Freak truly understands what a foreign traveler needs."
             </p>
             <div className="mt-6 flex items-center gap-4">
               <div className="w-10 h-10 rounded-full bg-white/20 border border-white/20" />
               <div className="flex flex-col">
                 <span className="text-xs font-bold uppercase tracking-widest text-white">Emma Wilson</span>
                 <span className="text-[10px] text-white/50 uppercase tracking-widest">London, UK</span>
               </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const CheckCircle = ({ className }: { className: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);
