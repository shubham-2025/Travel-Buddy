/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Star, Clock, ShieldCheck, CheckCircle, ChevronRight, Languages, Award, Calendar } from 'lucide-react';
import { Guide, TravelPackage } from '../types';
import { Badge } from './Modals';

interface DetailProps {
  item: TravelPackage | Guide;
  onBook: () => void;
  onCustomize?: () => void;
}

export const PackageDetail = ({ item, onBook, onCustomize }: { item: TravelPackage, onBook: () => void, onCustomize: () => void }) => {
  return (
    <div className="space-y-20">
      <section className="relative h-[65vh] rounded-[4rem] overflow-hidden shadow-2xl">
        <img src={item.image} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end p-12 md:p-24">
          <div className="space-y-6">
            <Badge className="bg-natural-accent text-white italic tracking-[0.2em]">PRIVATE COLLECTION</Badge>
            <h1 className="text-6xl md:text-8xl font-serif text-white italic leading-tight">{item.title}</h1>
            <div className="flex flex-wrap gap-8 text-white/80">
               <span className="flex items-center gap-3 text-lg font-serif italic"><MapPin className="w-5 h-5 text-natural-accent" /> {item.city}</span>
               <span className="flex items-center gap-3 text-lg font-serif italic"><Clock className="w-5 h-5 text-natural-accent" /> {item.durationDays} Days / {item.durationDays - 1} Nights</span>
            </div>
          </div>
        </div>
      </section>

      <div className="grid md:grid-cols-3 gap-24">
        <div className="md:col-span-2 space-y-20">
           <div className="space-y-10">
              <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-natural-accent">THE NARRATIVE ARCH</h2>
              <div className="space-y-16 relative">
                 <div className="absolute top-10 left-8 bottom-10 w-[1px] bg-natural-border dashed" />
                 {item.itinerary.map(day => (
                   <div key={day.day} className="flex gap-12 relative z-10">
                      <div className="w-16 h-16 rounded-full bg-natural-base border-4 border-white shadow-lg flex items-center justify-center shrink-0 text-xl font-serif font-bold italic">
                        {day.day}
                      </div>
                      <div className="space-y-6 pt-2">
                        <h3 className="text-3xl font-serif italic">{day.title}</h3>
                        <p className="text-natural-muted text-lg leading-relaxed max-w-2xl">{day.description}</p>
                        {day.activities && (
                          <div className="flex flex-wrap gap-4">
                             {day.activities.map(a => (
                               <span key={a} className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-natural-text/60">
                                 <CheckCircle className="w-3 h-3 text-natural-accent" /> {a}
                               </span>
                             ))}
                          </div>
                        )}
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="space-y-12">
              <div className="p-16 bg-white rounded-[4.5rem] border border-natural-border shadow-sm space-y-10">
                 <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-natural-accent">ACCOMMODATION</h2>
                 <div className="grid gap-6">
                    {[
                      { l: "Budget Verified", d: "Standard clean stay with essentials" },
                      { l: "Comfort Hotel", d: "3-star quality with breakfast", selected: true },
                      { l: "Boutique Heritage", d: "Historical stay with local soul" },
                      { l: "Premium 5-Star", d: "Luxury upgrade with full amenities" }
                    ].map((opt, i) => (
                      <div key={i} className={`p-6 rounded-[2rem] border-2 transition-all cursor-pointer ${opt.selected ? 'border-natural-accent bg-natural-accent/5' : 'border-natural-base hover:border-natural-accent/50'}`}>
                         <h4 className="text-lg font-serif italic">{opt.l}</h4>
                         <p className="text-xs text-natural-muted leading-relaxed">{opt.d}</p>
                      </div>
                    ))}
                 </div>
              </div>

              <div className="p-16 bg-white rounded-[4.5rem] border border-natural-border shadow-sm space-y-10">
                 <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-natural-accent">DINING PREFERENCE</h2>
                 <div className="flex flex-wrap gap-3">
                    {['Vegetarian', 'Non-Vegetarian', 'Vegan', 'Jain', 'Halal'].map(pref => (
                      <span key={pref} className="px-6 py-2 rounded-full border border-natural-border text-[10px] font-bold uppercase tracking-widest hover:bg-natural-accent hover:text-white transition-all cursor-pointer">
                        {pref}
                      </span>
                    ))}
                 </div>
                 <p className="text-[10px] text-natural-muted font-bold italic uppercase tracking-widest leading-relaxed">
                   Local food experiences and street food trails are included in all selections.
                 </p>
              </div>
           </div>

           <div className="space-y-10 p-16 bg-white rounded-[4rem] border border-natural-border shadow-sm">
              <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-natural-accent">SIGNATURE HIGHLIGHTS</h2>
              <div className="grid md:grid-cols-2 gap-10">
                 {item.highlights.map((h, i) => (
                   <div key={i} className="flex gap-6 items-start">
                      <div className="w-12 h-12 bg-natural-base rounded-2xl flex items-center justify-center shrink-0">
                         <span className="text-natural-accent font-serif font-bold">{i+1}</span>
                      </div>
                      <p className="text-lg font-serif italic text-natural-text opacity-80 leading-relaxed">{h}</p>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        <div className="space-y-12">
           <div className="bg-white p-12 rounded-[4rem] border border-natural-border shadow-natural sticky top-32 space-y-12">
              <div className="space-y-8">
                 <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-natural-muted">ALL-INCLUSIVE LOGISTICS</h3>
                 <div className="grid gap-6">
                    {item.includes.map(inc => (
                      <div key={inc} className="flex items-center gap-4 text-natural-text font-medium text-sm">
                         <div className="w-2 h-2 rounded-full bg-natural-accent" /> {inc}
                      </div>
                    ))}
                 </div>
              </div>

              <div className="pt-10 border-t border-natural-base space-y-10">
                 <div className="flex justify-between items-end">
                    <div className="flex flex-col">
                       <span className="text-[10px] font-bold uppercase tracking-widest text-natural-muted mb-2">Total investment</span>
                       <span className="text-5xl font-serif italic text-natural-text">₹{item.price}</span>
                    </div>
                    <span className="text-[10px] font-bold text-natural-muted uppercase tracking-widest opacity-50 mb-2">Per Traveler</span>
                 </div>
                 
                 <div className="grid gap-4">
                    <button onClick={onBook} className="w-full py-6 bg-natural-accent text-white rounded-[2rem] text-xl font-bold hover:bg-natural-accent-hover transition-all shadow-xl shadow-natural-accent/20">
                       Secure This Experience
                    </button>
                    <button onClick={onCustomize} className="w-full py-5 border-2 border-natural-border text-natural-text rounded-[2rem] text-sm font-bold uppercase tracking-widest hover:bg-natural-base transition-all">
                       Customize Your Trip
                    </button>
                 </div>

                 <p className="text-center text-[9px] font-bold uppercase tracking-[0.2em] text-natural-muted italic">
                   Airport Pickup & Dropoff Included <br/> Verified 24/7 Support
                 </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export const GuideProfile = ({ guide, onBook }: { guide: Guide, onBook: () => void }) => {
  return (
    <div className="space-y-20">
      <div className="grid md:grid-cols-2 gap-24 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative rounded-[4rem] overflow-hidden shadow-2xl aspect-[4/5]"
        >
          <img src={guide.photo} className="w-full h-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 p-12 bg-gradient-to-t from-black/80 to-transparent">
             <div className="flex flex-wrap gap-4">
               {guide.languages.map(l => (
                 <Badge key={l} className="bg-white/10 backdrop-blur-md border border-white/20 text-white italic">{l}</Badge>
               ))}
             </div>
          </div>
        </motion.div>

        <div className="space-y-12">
           <div className="space-y-6">
              <Badge className="bg-natural-accent text-white italic">CERTIFIED INSIDER</Badge>
              <h1 className="text-7xl font-serif italic leading-tight">{guide.name}</h1>
              <div className="flex items-center gap-8 text-xl text-natural-muted font-serif italic">
                 <span className="flex items-center gap-3"><MapPin className="w-6 h-6 text-natural-accent" /> {guide.city}</span>
                 <span className="flex items-center gap-3"><Star className="w-6 h-6 text-natural-accent fill-natural-accent" /> {guide.rating} ({guide.reviewsCount} reviews)</span>
              </div>
           </div>

           <div className="p-10 bg-white rounded-[3.5rem] border border-natural-border shadow-sm italic text-2xl font-serif leading-relaxed text-natural-text opacity-90 relative">
              <div className="absolute -top-6 -left-6 w-14 h-14 bg-natural-base rounded-full flex items-center justify-center text-4xl font-serif text-natural-accent shadow-sm border border-natural-border">“</div>
              <p>{guide.bio}</p>
           </div>

           <div className="grid grid-cols-3 gap-8">
              <div className="space-y-2">
                 <div className="text-4xl font-serif font-bold italic">{guide.experienceYears}y</div>
                 <div className="text-[10px] font-bold uppercase tracking-widest text-natural-muted">Local Expertise</div>
              </div>
              <div className="space-y-2 border-x border-natural-border px-8">
                 <div className="text-4xl font-serif font-bold italic">₹{guide.hourlyRate}</div>
                 <div className="text-[10px] font-bold uppercase tracking-widest text-natural-muted">Hourly rate</div>
              </div>
              <div className="space-y-2 px-8">
                 <div className="text-4xl font-serif font-bold italic">₹{guide.dailyRate}</div>
                 <div className="text-[10px] font-bold uppercase tracking-widest text-natural-muted">Day session</div>
              </div>
           </div>

           <div className="pt-10">
              <button 
                onClick={onBook}
                className="w-full py-6 bg-natural-text text-white rounded-[2rem] text-xl font-bold hover:bg-black transition-all shadow-xl shadow-natural-text/20 flex items-center justify-center gap-4"
              >
                Book Session with {guide.name.split(' ')[0]} <ChevronRight className="w-5 h-5" />
              </button>
           </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-16 pt-20">
         <div className="md:col-span-2 space-y-12">
            <h2 className="text-3xl font-serif italic border-b border-natural-border pb-6">Recent Testimonials</h2>
            <div className="space-y-12">
               {guide.reviews?.map(review => (
                 <div key={review.id} className="space-y-6">
                    <div className="flex justify-between items-start">
                       <div className="flex gap-1 text-natural-accent">
                          {[...Array(5)].map((_, i) => (
                             <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'opacity-20'}`} />
                          ))}
                       </div>
                       <span className="text-xs font-bold uppercase tracking-widest text-natural-muted">{review.date}</span>
                    </div>
                    <p className="text-2xl font-serif italic text-natural-text leading-relaxed">"{review.comment}"</p>
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-full bg-natural-base border border-natural-border shadow-sm flex items-center justify-center font-serif italic font-bold text-natural-accent">
                          {review.userName[0]}
                       </div>
                       <div className="flex flex-col">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-natural-text">{review.userName}</span>
                          <span className="text-[8px] font-bold uppercase tracking-widest text-natural-muted">Verified Traveler</span>
                       </div>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="space-y-12">
            <div className="bg-white p-12 rounded-[4.5rem] border border-natural-border shadow-sm space-y-10">
               <h3 className="text-[10px] font-bold uppercase tracking-widest text-natural-accent">CREDENTIALS</h3>
               <div className="space-y-8">
                  <div className="flex gap-6 items-start font-serif italic">
                     <Languages className="w-6 h-6 text-natural-accent shrink-0" />
                     <div className="space-y-1">
                        <h4 className="text-lg">Fluent Languages</h4>
                        <p className="text-sm text-natural-muted leading-relaxed">{guide.languages.join(', ')}</p>
                     </div>
                  </div>
                  <div className="flex gap-6 items-start font-serif italic">
                     <Award className="w-6 h-6 text-natural-accent shrink-0" />
                     <div className="space-y-1">
                        <h4 className="text-lg">Accreditations</h4>
                        <p className="text-sm text-natural-muted leading-relaxed">National Tour Guide Permit • Historical Society Member</p>
                     </div>
                  </div>
                  <div className="flex gap-6 items-start font-serif italic">
                     <ShieldCheck className="w-6 h-6 text-natural-accent shrink-0" />
                     <div className="space-y-1">
                        <h4 className="text-lg">Verified Identity</h4>
                        <p className="text-sm text-natural-muted leading-relaxed">Passes annual background and health screenings.</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};
