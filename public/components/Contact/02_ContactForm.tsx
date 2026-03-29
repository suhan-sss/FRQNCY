'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Prevents the page from reloading
    setIsSubmitting(true);
    
    // Simulate a fake sending delay for a premium feel
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Thanks for your bold hello! We will be in touch soon.");
    }, 1500);
  };

  const inputClasses = "w-full bg-transparent border-b border-[#A0A2A1] pb-4 text-xl md:text-2xl font-medium text-[#2A2A2A] focus:border-[#2A2A2A] transition-colors outline-none placeholder:text-[#838584]";

  return (
    <section className="relative w-full px-6 md:px-10 pt-20 pb-32 bg-[#F0F1F1]">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-10">
        
        {/* --- LEFT: SHORT TEXT --- */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-6"
        >
          <h2 className="text-m opacity-70 md:text-lg font-semibold text-[#5A5A5A] pt-4">
            The best ideas begin with a bold hello.
          </h2>
        </motion.div>

        {/* --- RIGHT: THE FORM --- */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-6"
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-8 w-full ">
            
            {/* Name Input (Required) */}
            <div>
              <input type="text" placeholder="Name" required className={inputClasses} />
            </div>

            {/* Email Input (Required, automatically checks for '@' symbol) */}
            <div>
              <input type="email" placeholder="Email" required className={inputClasses} />
            </div>

            {/* Budget Input */}
            <div>
              <input type="text" placeholder="Budget" required className={inputClasses} />
            </div>

            {/* Message Textarea */}
            <div>
              <textarea 
                placeholder="Message" 
                required 
                rows={4} 
                className={`${inputClasses} resize-none min-h-[120px]`} 
              />
            </div>

            {/* Submit Button */}
           <button 
            type="submit" 
            disabled={isSubmitting}
            className="mt-6 w-full bg-[#2A2A2A] text-[#F0F1F1] font-semibold text-lg py-4 rounded-[12px] transition-all duration-300 cursor-pointer hover:bg-black disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none"
            >
            {isSubmitting ? 'Sending...' : 'Submit'}
            </button>
                        
          </form>
        </motion.div>

      </div>
    </section>
  );
}