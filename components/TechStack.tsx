import React from 'react';
import { TECH_STACK } from '../constants';

const TechStack = () => {
  return (
    <section className="py-20 bg-brand/5 dark:bg-white/5 border-y border-gray-200 dark:border-white/5 relative overflow-hidden z-10">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-light-bg dark:from-dark-bg to-transparent z-20" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-light-bg dark:from-dark-bg to-transparent z-20" />

      <div className="flex whitespace-nowrap overflow-hidden">
        <div className="flex animate-marquee gap-16 items-center">
          {/* Double the list for seamless loop */}
          {[...TECH_STACK, ...TECH_STACK, ...TECH_STACK].map((tech, i) => (
            <span 
              key={i} 
              className="text-4xl md:text-6xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-gray-400 to-gray-200 dark:from-gray-600 dark:to-gray-800 opacity-50 hover:opacity-100 transition-opacity cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
