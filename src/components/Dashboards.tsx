/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Users, UserCheck, Briefcase, AlertCircle, CheckCircle, Clock, MapPin, Star, DollarSign, ShieldCheck, ChevronRight, User
} from 'lucide-react';
import { Booking, User as UserType } from '../types';
import { Badge } from './Modals';

interface DashboardProps {
  role: 'traveler' | 'guide' | 'admin';
  user: UserType | null;
  bookings: Booking[];
}

export const Dashboards = ({ role, user, bookings }: DashboardProps) => {
  if (role === 'admin') {
    return (
      <div className="space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-natural-border pb-10 gap-8">
          <div className="space-y-4">
            <h1 className="text-xs font-bold uppercase tracking-[0.4em] text-natural-accent px-4 py-2 bg-natural-accent/5 rounded-full inline-block">CENTRAL COMMAND</h1>
            <h1 className="text-6xl font-serif italic">Director Dashboard</h1>
            <p className="text-xl text-natural-muted font-light max-w-lg">Monitoring the pulse of international travel across the subcontinent.</p>
          </div>
        </div>

        {/* Admin Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: 'Annual Revenue', value: '₹14.2M', trend: '+12%', color: 'text-natural-accent' },
            { label: 'Total Bookings', value: '1,248', trend: '+8%', color: 'text-natural-secondary' },
            { label: 'Active Travelers', value: '86', trend: 'In-country', color: 'text-natural-gold' },
            { label: 'Guide Approvals', value: '12', trend: 'Pending', color: 'text-orange-500' }
          ].map((stat, i) => (
            <div key={i} className="p-8 bg-white border border-natural-border rounded-[3rem] shadow-sm space-y-3 group hover:border-natural-accent transition-colors">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-natural-muted">{stat.label}</span>
              <div className="flex items-end justify-between">
                <span className={`text-5xl font-serif italic ${stat.color}`}>{stat.value}</span>
                <span className="text-[10px] font-bold uppercase tracking-widest bg-natural-base px-3 py-1 rounded-full">{stat.trend}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 p-16 bg-white border border-natural-border rounded-[4.5rem] shadow-sm space-y-10">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-natural-accent">CRITICAL TICKETS</h2>
              <div className="text-[10px] uppercase font-bold tracking-widest text-red-500 bg-red-50 px-4 py-2 rounded-full animate-pulse">2 EMERGENCY ALERTS</div>
            </div>
            <div className="space-y-6">
              {[
                { id: 'T-102', user: 'Mark Wilson', type: 'Emergency Support', status: 'In Progress', time: '12m ago' },
                { id: 'T-103', user: 'Lulu Chen', type: 'Pickup Delay', status: 'Assigned', time: '45m ago' }
              ].map(ticket => (
                <div key={ticket.id} className="p-6 bg-natural-base/30 border border-natural-border rounded-3xl flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest mb-1">{ticket.user}</h4>
                    <p className="text-xs text-natural-muted italic font-serif">{ticket.type} • {ticket.id}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-bold uppercase tracking-widest mb-1">{ticket.status}</div>
                    <div className="text-[9px] text-natural-muted uppercase font-bold">{ticket.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-16 bg-natural-secondary text-white rounded-[4.5rem] shadow-sm space-y-10 relative overflow-hidden">
            <div className="relative z-10 space-y-8">
              <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-natural-accent">MARKET OVERVIEW</h2>
              <div className="space-y-6">
                {[
                  { l: 'US & Europe', p: '64%' },
                  { l: 'Southeast Asia', p: '22%' },
                  { l: 'Australia/Japan', p: '14%' }
                ].map(m => (
                  <div key={m.l} className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                      <span>{m.l}</span>
                      <span>{m.p}</span>
                    </div>
                    <div className="w-full bg-white/20 h-1 rounded-full overflow-hidden">
                        <div className="bg-natural-accent h-full" style={{ width: m.p }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (role === 'guide') {
    return (
      <div className="space-y-12">
        <div className="flex justify-between items-end border-b border-natural-border pb-8">
          <div><h1 className="text-[10px] font-bold uppercase tracking-[0.4em] text-natural-accent mb-2">GUIDE PORTAL</h1><h1 className="text-5xl font-serif">Namaste, {user?.name.split(' ')[0]}</h1></div>
          <div className="w-12 h-12 rounded-full border-2 border-natural-accent p-1">
             <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d" className="w-full h-full rounded-full object-cover" />
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
           <div className="bg-natural-secondary text-white p-10 rounded-[3.5rem] space-y-6">
              <h4 className="text-[8px] font-bold uppercase tracking-[0.3em] text-white/50">Earnings</h4>
              <h4 className="text-5xl font-serif">₹28,400</h4>
              <button className="w-full py-3 bg-natural-accent rounded-xl text-[10px] font-bold uppercase tracking-widest">Withdraw</button>
           </div>
           <div className="bg-white p-10 rounded-[3.5rem] border border-natural-border space-y-6">
              <h4 className="text-[8px] font-bold uppercase tracking-[0.3em] text-natural-muted">Rating</h4>
              <div className="flex items-center gap-2 text-4xl font-serif">4.9 <Star className="w-6 h-6 text-amber-400 fill-current" /></div>
              <p className="text-[10px] text-natural-muted uppercase tracking-widest">Across 124 reviews</p>
           </div>
           <div className="bg-white p-10 rounded-[3.5rem] border border-natural-border space-y-6">
              <h4 className="text-[8px] font-bold uppercase tracking-[0.3em] text-natural-muted">Bookings</h4>
              <h4 className="text-5xl font-serif">03</h4>
              <button className="w-full py-3 border border-natural-border rounded-xl text-[10px] font-bold uppercase tracking-widest">View All</button>
           </div>
        </div>
        <div className="bg-white rounded-[3rem] border border-natural-border p-10"><h3 className="text-xl font-serif italic mb-6">Recent Feedback</h3>
           <div className="space-y-6">
              {[1,2].map(i => (
                <div key={i} className="border-b border-natural-base pb-6 last:border-0">
                   <p className="text-sm italic font-serif opacity-70 mb-2">"Expertly handled our group through the crowded markets. Highly recommended."</p>
                   <span className="text-[10px] font-bold uppercase tracking-widest text-natural-muted">Hans M. • Germany</span>
                </div>
              ))}
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-natural-border pb-10 gap-8">
        <div className="space-y-4">
          <h1 className="text-xs font-bold uppercase tracking-[0.4em] text-natural-accent px-4 py-2 bg-natural-accent/5 rounded-full inline-block">TRAVELER PORTAL</h1>
          <h1 className="text-6xl font-serif italic text-natural-text">Namaste, {user?.name.split(' ')[0]}</h1>
          <p className="text-xl text-natural-muted font-light max-w-lg">Your itinerary is set. We're waiting for you at the airport.</p>
        </div>
        <div className="flex gap-4">
           <div className="p-6 bg-white rounded-3xl border border-natural-border shadow-sm min-w-[200px]">
              <span className="text-[8px] font-bold uppercase tracking-widest text-natural-muted block mb-1">Active Bookings</span>
              <span className="text-3xl font-serif italic text-natural-accent">{bookings.length} JOURNEYS</span>
           </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-16">
         <div className="md:col-span-2 space-y-10">
            <h3 className="text-2xl font-serif italic">My Current Itinerary</h3>
            {bookings.length === 0 ? (
              <div className="p-20 bg-white rounded-[4.5rem] border border-dashed border-natural-border text-center space-y-6">
                  <p className="text-natural-muted italic font-serif text-lg leading-relaxed">You haven't booked a journey yet. <br />Explore our hand-picked curated collections.</p>
                  <button className="px-10 py-4 bg-natural-accent text-white rounded-3xl text-[10px] font-bold uppercase tracking-[0.2em] shadow-lg shadow-natural-accent/20">Explore Packages</button>
              </div>
            ) : (
              <div className="space-y-8">
                {bookings.map(b => (
                  <div key={b.id} className="bg-white p-10 rounded-[4rem] border border-natural-border flex flex-col md:flex-row gap-10 hover:shadow-natural transition-all duration-500">
                     <div className="w-48 h-56 bg-natural-base rounded-[3rem] overflow-hidden shrink-0 shadow-sm">
                        <img src="https://images.unsplash.com/photo-1548013146-72479768bbaa" className="w-full h-full object-cover" />
                     </div>
                     <div className="flex-1 space-y-6">
                        <div className="flex gap-3 items-center">
                          <Badge className="bg-amber-50 text-amber-600 font-bold uppercase tracking-widest">{b.type}</Badge>
                          <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest px-3 py-1 bg-green-50 rounded-full">{b.status}</span>
                        </div>
                        <h4 className="text-4xl font-serif leading-tight">Golden Triangle Starter Journey</h4>
                        <div className="flex flex-wrap gap-6 text-xs text-natural-muted italic font-medium">
                          <span className="flex items-center gap-2 font-serif"><Clock className="w-4 h-4 text-natural-accent" /> June 12th Arrival</span>
                          <span className="flex items-center gap-2 font-serif"><MapPin className="w-4 h-4 text-natural-accent" /> Delhi / Agra / Jaipur</span>
                        </div>
                        <div className="flex gap-4 pt-4 border-t border-natural-base">
                           <button className="flex-1 py-4 bg-natural-secondary text-white rounded-2xl text-[9px] font-bold uppercase tracking-widest">Download Voucher</button>
                           <button className="flex-1 py-4 border border-natural-border rounded-2xl text-[9px] font-bold uppercase tracking-widest">Support Chat</button>
                        </div>
                     </div>
                  </div>
                ))}
              </div>
            )}
         </div>

         <div className="space-y-10">
            <div className="p-10 bg-white rounded-[3.5rem] border border-natural-border shadow-sm space-y-8">
               <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-natural-accent">HELP & SUPPORT</h3>
               <div className="space-y-4">
                  <button className="w-full p-5 bg-natural-base rounded-2xl flex justify-between items-center text-sm font-serif italic group">
                    <span className="flex items-center gap-3">Live WhatsApp Support</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="w-full p-5 bg-natural-base rounded-2xl flex justify-between items-center text-sm font-serif italic group">
                    <span className="flex items-center gap-3">Safety & Travel Guidelines</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
               </div>
            </div>
            <div className="p-12 bg-natural-accent text-white rounded-[4rem] space-y-6 shadow-2xl shadow-natural-accent/20 relative overflow-hidden group">
               <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
               <ShieldCheck className="w-12 h-12 relative z-10" />
               <h3 className="text-3xl font-serif italic relative z-10 leading-tight">Verified <br />Safety Shield</h3>
               <p className="text-white/80 text-xs leading-relaxed relative z-10 font-light">
                 Relax, we've got you covered 24/7. From verified drivers to real-time support during your entire stay.
               </p>
            </div>
         </div>
      </div>
    </div>
  );
};
