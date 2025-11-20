import React from 'react';
import { SERVICES } from '../constants';
import { motion } from 'framer-motion';

const Services = () => {
  return (
    <section id="services" className="py-24 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-gray-900 dark:text-white">Our Services</h2>
          <div className="h-1 w-20 bg-brand rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          {SERVICES.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`
                group relative p-8 rounded-3xl border border-gray-200 dark:border-white/10 
                bg-white/50 dark:bg-white/5 backdrop-blur-sm hover:bg-white/80 dark:hover:bg-white/10
                transition-colors duration-500 flex flex-col justify-between overflow-hidden
                ${service.colSpan === 2 ? 'md:col-span-2' : 'md:col-span-1'}
                ${service.colSpan === 3 ? 'md:col-span-3' : ''}
              `}
            >
              {/* Hover Gradient Border Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-brand/20 to-transparent" />
              </div>

              <div className="relative z-10">
                <div className="mb-4 p-3 bg-brand/10 rounded-2xl w-fit text-brand group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{service.description}</p>
              </div>
              
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-4 group-hover:translate-x-0">
                 <span className="text-brand font-mono text-sm">0{index + 1}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
