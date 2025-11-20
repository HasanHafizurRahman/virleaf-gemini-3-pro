import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-gray-200 dark:border-white/10 bg-light-bg dark:bg-dark-bg z-10 relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-brand rounded-full" />
          <span className="text-xl font-display font-bold tracking-tighter text-gray-900 dark:text-white">VIRLEAF</span>
        </div>

        <div className="text-sm text-gray-500">
          © 2024 Virleaf Agency. All rights reserved.
        </div>

        <div className="flex gap-6">
          <a href="#" className="text-gray-500 hover:text-brand transition-colors"><Twitter size={20} /></a>
          <a href="#" className="text-gray-500 hover:text-brand transition-colors"><Linkedin size={20} /></a>
          <a href="#" className="text-gray-500 hover:text-brand transition-colors"><Instagram size={20} /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
