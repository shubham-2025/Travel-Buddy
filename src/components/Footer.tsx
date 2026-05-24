/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MapIcon } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-natural-border py-20 mt-32">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-start gap-12">
        <div className="space-y-6 max-w-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-natural-accent rounded-lg rotate-12 flex items-center justify-center">
              <MapIcon className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-natural-accent font-serif italic">Travel Freak</span>
          </div>
          <p className="text-natural-muted text-sm leading-relaxed">
            Revolutionizing the way foreign tourists explore India. From airport pickup to final drop, we handle every detail so you can focus on the story.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24">
          <div className="space-y-6">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-natural-text">Company</h4>
            <ul className="space-y-4 text-sm text-natural-muted">
              <li><a href="#" className="hover:text-natural-accent transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-natural-accent transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-natural-accent transition-colors">Press</a></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-natural-text">Resources</h4>
            <ul className="space-y-4 text-sm text-natural-muted">
              <li><a href="#" className="hover:text-natural-accent transition-colors">Travel Blog</a></li>
              <li><a href="#" className="hover:text-natural-accent transition-colors">Safety Guide</a></li>
              <li><a href="#" className="hover:text-natural-accent transition-colors">Contact Support</a></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-natural-text">Legal</h4>
            <ul className="space-y-4 text-sm text-natural-muted">
              <li><a href="#" className="hover:text-natural-accent transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-natural-accent transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-natural-accent transition-colors">Cancellation Policy</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-natural-border flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-natural-muted text-[10px] font-bold uppercase tracking-[0.2em]">© 2026 Travel Freak Artisanal Travel. All rights reserved.</p>
        <div className="flex gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-natural-muted">
          <a href="#" className="hover:text-natural-accent">Instagram</a>
          <a href="#" className="hover:text-natural-accent">Twitter</a>
          <a href="#" className="hover:text-natural-accent">YouTube</a>
        </div>
      </div>
    </footer>
  );
};
