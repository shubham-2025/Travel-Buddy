/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';

interface ModalProps {
  onClose: () => void;
  children: React.ReactNode;
}

export const Modal = ({ onClose, children }: ModalProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-10"
    >
      <div className="absolute inset-0 bg-natural-text/40 backdrop-blur-md" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        className="relative w-full max-w-7xl bg-natural-base rounded-[4rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
      >
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 w-14 h-14 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-natural-text shadow-xl z-20 hover:bg-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
        <div className="flex-1 overflow-y-auto p-10 md:p-16">
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
};

export const Badge = ({ children, className = "" }: { children: React.ReactNode, className?: string, key?: React.Key }) => (
  <span className={`px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full shadow-sm ${className}`}>
    {children}
  </span>
);
