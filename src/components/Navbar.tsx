/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MapIcon, Menu, X, User as UserIcon } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  setView: (view: any) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
}

export const Navbar = ({ currentView, setView, isMenuOpen, setIsMenuOpen }: NavbarProps) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-natural-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setView('home')}>
            <div className="w-10 h-10 bg-natural-accent rounded-xl rotate-12 flex items-center justify-center group-hover:rotate-0 transition-transform duration-500">
              <MapIcon className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-natural-accent font-serif italic">Travel Freak</span>
          </div>

          <div className="hidden md:flex items-center space-x-10">
            <button 
              onClick={() => setView('packages')}
              className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-all hover:text-natural-accent ${currentView === 'packages' ? 'text-natural-accent' : 'text-natural-muted'}`}
            >
              Packages
            </button>
            <button 
              onClick={() => setView('guides')}
              className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-all hover:text-natural-accent ${currentView === 'guides' ? 'text-natural-accent' : 'text-natural-muted'}`}
            >
              Local Guides
            </button>
            <button 
              onClick={() => setView('dashboard')}
              className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-all hover:text-natural-accent ${currentView === 'dashboard' ? 'text-natural-accent' : 'text-natural-muted'}`}
            >
              My Trips
            </button>
            <div className="h-6 w-[1px] bg-natural-border" />
            <button 
              onClick={() => setView('admin')}
              className="w-10 h-10 rounded-full border border-natural-border flex items-center justify-center hover:bg-natural-base transition-colors"
            >
              <UserIcon className="w-5 h-5 text-natural-muted" />
            </button>
          </div>

          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-natural-text"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
