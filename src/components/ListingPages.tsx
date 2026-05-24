/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Star, ChevronRight, Clock, ShieldCheck, CreditCard } from 'lucide-react';
import { Guide, TravelPackage } from '../types';
import { Badge } from './Modals';

interface ListingsProps {
  guides?: Guide[];
  packages?: TravelPackage[];
  onSelectGuide?: (guide: Guide) => void;
  onSelectPackage?: (pkg: TravelPackage) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const PackageListing = ({ packages, onSelectPackage, searchQuery, setSearchQuery }: ListingsProps) => {
  return (
    <div className="space-y-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-natural-border pb-10 gap-8">
        <div className="space-y-4">
          <h1 className="text-xs font-bold uppercase tracking-[0.4em] text-natural-accent px-4 py-2 bg-natural-accent/5 rounded-full inline-block">COLLECTIONS</h1>
          <h1 className="text-6xl font-serif italic">The Art of Travel</h1>
          <p className="text-xl text-natural-muted font-light max-w-lg">Hand-picked end-to-end experiences across the Indian subcontinent.</p>
        </div>
        <div className="flex bg-white p-2 rounded-2xl shadow-sm border border-natural-border max-w-md w-full h-16">
          <div className="px-6 flex items-center flex-1">
            <Search className="w-5 h-5 text-natural-muted mr-4" />
            <input 
              type="text" 
              placeholder="Search by city or theme..." 
              className="bg-transparent text-sm font-medium outline-none w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {packages?.filter(p => 
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
          p.city.toLowerCase().includes(searchQuery.toLowerCase())
        ).map(pkg => (
          <motion.div 
            key={pkg.id}
            whileHover={{ y: -8 }}
            onClick={() => onSelectPackage?.(pkg)}
            className="bg-white rounded-[4rem] overflow-hidden shadow-sm border border-natural-border group cursor-pointer flex flex-col h-full"
          >
            <div className="relative h-96 m-4 rounded-[3.2rem] overflow-hidden">
              <img src={pkg.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[3s]" />
              <div className="absolute top-8 left-8">
                <Badge className="bg-natural-accent text-white uppercase tracking-widest">{pkg.durationDays} Days</Badge>
              </div>
              <div className="absolute top-8 right-8">
                <Badge className="bg-white/90 backdrop-blur text-natural-text">Premium</Badge>
              </div>
            </div>
            <div className="p-12 pt-6 flex-1 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <h3 className="text-4xl font-serif leading-tight">{pkg.title}</h3>
                </div>
                <p className="text-natural-muted text-lg leading-relaxed line-clamp-2 italic font-serif">{pkg.description}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {pkg.includes.slice(0, 4).map(inc => (
                    <span key={inc} className="text-[9px] font-bold text-natural-muted uppercase tracking-widest border border-natural-border px-5 py-2 rounded-full bg-natural-base/30">
                      {inc}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-12 flex items-center justify-between border-t border-natural-base mt-auto">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-natural-muted mb-1">Total Investment</span>
                  <span className="text-5xl font-serif italic text-natural-accent">₹{pkg.price}</span>
                </div>
                <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-natural-text group-hover:text-natural-accent transition-colors">
                  View Detail Itinerary <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export const GuideListing = ({ guides, onSelectGuide, searchQuery, setSearchQuery }: ListingsProps) => {
  return (
    <div className="space-y-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-natural-border pb-10 gap-8">
        <div className="space-y-4">
          <h1 className="text-xs font-bold uppercase tracking-[0.4em] text-natural-accent px-4 py-2 bg-natural-accent/5 rounded-full inline-block">LOCAL EXPERTS</h1>
          <h1 className="text-6xl font-serif italic">Vetted Insiders</h1>
          <p className="text-xl text-natural-muted font-light max-w-lg">Certified storytellers, historians, and local curators ready to guide your journey.</p>
        </div>
        <div className="flex bg-white p-2 rounded-2xl shadow-sm border border-natural-border max-w-md w-full h-16">
          <div className="px-6 flex items-center flex-1">
            <Search className="w-5 h-5 text-natural-muted mr-4" />
            <input 
              type="text" 
              placeholder="Search by city, language..." 
              className="bg-transparent text-sm font-medium outline-none w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        {guides?.filter(g => 
          g.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
          g.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
          g.languages.some(l => l.toLowerCase().includes(searchQuery.toLowerCase()))
        ).map(guide => (
          <motion.div 
            key={guide.id}
            whileHover={{ y: -8 }}
            onClick={() => onSelectGuide?.(guide)}
            className="bg-white rounded-[3.5rem] overflow-hidden shadow-sm border border-natural-border group cursor-pointer flex flex-col"
          >
            <div className="relative aspect-[4/5] m-4 rounded-[2.8rem] overflow-hidden">
              <img src={guide.photo} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]" />
              <div className="absolute top-6 right-6 bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest shadow-lg">
                {guide.city}
              </div>
            </div>
            <div className="p-10 pt-2 space-y-6 flex-1 flex flex-col text-center">
              <div>
                <h3 className="text-3xl font-serif italic mb-1">{guide.name}</h3>
                <div className="flex justify-center gap-2">
                  {guide.languages.slice(0, 2).map(l => (
                    <span key={l} className="text-[8px] font-bold uppercase tracking-widest text-natural-muted">{l}</span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 border-y border-natural-base py-6">
                <div className="space-y-1">
                  <div className="text-xl font-bold font-serif">{guide.rating}</div>
                  <div className="text-[8px] uppercase tracking-widest text-natural-muted font-bold">Rating</div>
                </div>
                <div className="space-y-1 border-x border-natural-base">
                  <div className="text-xl font-bold font-serif">{guide.experienceYears}y</div>
                  <div className="text-[8px] uppercase tracking-widest text-natural-muted font-bold">Exp</div>
                </div>
                <div className="space-y-1">
                  <div className="text-xl font-bold font-serif">₹{guide.dailyRate}</div>
                  <div className="text-[8px] uppercase tracking-widest text-natural-muted font-bold">Daily</div>
                </div>
              </div>

              <button className="w-full py-4 border-2 border-natural-accent text-natural-accent rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-natural-accent hover:text-white transition-all">
                View Expert Profile
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
