import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROJECTS } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const Projects = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Horizontal scroll transform
  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-75%"]);

  return (
    <section ref={targetRef} id="projects" className="relative h-[300vh] z-10">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden bg-light-bg dark:bg-dark-bg/90 backdrop-blur-xl">
        
        <div className="absolute top-12 left-12 z-20">
          <h2 className="text-4xl font-display font-bold text-gray-900 dark:text-white">Selected Works</h2>
          <p className="text-gray-500 mt-2">Case Studies 2024-2025</p>
        </div>

        <motion.div style={{ x }} className="flex gap-12 pl-12 md:pl-[20vw]">
          {PROJECTS.map((project) => (
            <div 
              key={project.id} 
              className="relative h-[60vh] w-[80vw] md:w-[600px] flex-shrink-0 rounded-3xl overflow-hidden group"
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500 z-10" />
              <img 
                src={project.image} 
                alt={project.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 to-transparent z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-brand font-mono text-sm mb-2 block">{project.category}</span>
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-3xl font-bold text-white mb-2">{project.title}</h3>
                    <p className="text-gray-300 max-w-sm">{project.description}</p>
                  </div>
                  <button className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-brand hover:text-white transition-colors">
                    <ArrowUpRight size={24} />
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          {/* "More" Card */}
          <div className="h-[60vh] w-[300px] flex-shrink-0 flex items-center justify-center border border-dashed border-gray-400 dark:border-gray-700 rounded-3xl">
             <span className="text-xl font-display font-bold text-gray-500">View All Archives</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
