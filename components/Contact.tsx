import React from 'react';
import MagneticButton from './UI/MagneticButton';

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6 relative z-10">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl md:text-7xl font-display font-bold mb-8 text-gray-900 dark:text-white">
          Ready to <span className="text-brand">grow?</span>
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-16">
          Let's cultivate your next digital breakthrough.
        </p>

        <form className="w-full max-w-lg mx-auto space-y-8 text-left" onSubmit={(e) => e.preventDefault()}>
          <div className="group relative z-0 w-full mb-6 group">
            <input 
              type="text" 
              name="name" 
              className="block py-2.5 px-0 w-full text-lg text-gray-900 dark:text-white bg-transparent border-0 border-b-2 border-gray-300 dark:border-gray-600 appearance-none focus:outline-none focus:ring-0 focus:border-brand peer transition-colors" 
              placeholder=" " 
              required 
            />
            <label className="peer-focus:font-medium absolute text-lg text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
              Your Name
            </label>
          </div>
          
          <div className="group relative z-0 w-full mb-6 group">
            <input 
              type="email" 
              name="email" 
              className="block py-2.5 px-0 w-full text-lg text-gray-900 dark:text-white bg-transparent border-0 border-b-2 border-gray-300 dark:border-gray-600 appearance-none focus:outline-none focus:ring-0 focus:border-brand peer transition-colors" 
              placeholder=" " 
              required 
            />
            <label className="peer-focus:font-medium absolute text-lg text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
              Email Address
            </label>
          </div>

          <div className="group relative z-0 w-full mb-12 group">
            <textarea 
              name="message" 
              rows={4}
              className="block py-2.5 px-0 w-full text-lg text-gray-900 dark:text-white bg-transparent border-0 border-b-2 border-gray-300 dark:border-gray-600 appearance-none focus:outline-none focus:ring-0 focus:border-brand peer transition-colors resize-none" 
              placeholder=" " 
              required 
            />
            <label className="peer-focus:font-medium absolute text-lg text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
              Tell us about your project
            </label>
          </div>

          <div className="flex justify-center">
            <MagneticButton>Send Message</MagneticButton>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
