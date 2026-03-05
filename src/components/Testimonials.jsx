import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

// --- UPDATED IMPORTS: ALL JPG ---
import logo1 from '../assets/imagelogo1.jpg'; 
import logo2 from '../assets/imagelogo2.jpg'; 
import logo3 from '../assets/imagelogo3.jpg'; 
import logo4 from '../assets/imagelogo4.jpg'; 
import groupBg from '../assets/Group.png';    

const clients = [
  { id: 1, logo: logo1, name: "Ana'z Herbals", theme: "shadow-green-400/20" },
  { id: 2, logo: logo2, name: "Dome Moda", theme: "shadow-cyan-400/20" },
  { id: 3, logo: logo3, name: "PSOF", theme: "shadow-indigo-500/20" },
  { id: 4, logo: logo4, name: "GC Global Tech", theme: "shadow-pink-500/20" },
];

const marqueeClients = [...clients, ...clients, ...clients];

const Testimonials = () => {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-[1920px] mx-auto relative z-10">
        
        {/* --- SECTION 1: MARQUEE LOGOS --- */}
        <div className="relative w-full mb-32 group/marquee">
          
          {/* Edge Gradients */}
          <div className="absolute top-0 left-0 h-full w-40 bg-gradient-to-r from-black via-black/80 to-transparent z-20 pointer-events-none" />
          <div className="absolute top-0 right-0 h-full w-40 bg-gradient-to-l from-black via-black/80 to-transparent z-20 pointer-events-none" />

          {/* Rail Lines */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-white/10" />
          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/10" />

          <div className="flex overflow-hidden py-12">
            <motion.div 
              className="flex gap-12 items-center flex-nowrap pl-12"
              animate={{ x: ["0%", "-33.33%"] }}
              transition={{ 
                ease: "linear", 
                duration: 25, 
                repeat: Infinity 
              }}
            >
              {marqueeClients.map((client, index) => (
                <div 
                  key={`${client.id}-${index}`}
                  className="relative flex-shrink-0 group"
                >
                  {/* UPDATED CARD STYLE: 
                      - bg-white: White background for visibility
                      - border-gray-100: Subtle light border
                      - text/brightness adjusted for light background
                   */}
                  <div className={`relative z-10 w-72 h-48 bg-white border border-gray-200 rounded-2xl flex items-center justify-center p-8 transition-all duration-500 group-hover:-translate-y-2 group-hover:border-primary/50 group-hover:bg-gray-50 ${client.theme} group-hover:shadow-2xl`}>
                    
                    <img 
                      src={client.logo} 
                      alt={client.name} 
                      className="w-full h-full object-contain filter drop-shadow-sm transition-all duration-300 group-hover:scale-110 mix-blend-multiply" 
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* --- SECTION 2: TESTIMONIAL CARD --- */}
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative w-full min-h-[500px] rounded-3xl overflow-hidden border border-white/10 bg-[#080808] shadow-[0_0_60px_rgba(0,194,255,0.1)]"
          >
            {/* Background */}
            <div className="absolute inset-0 z-0">
               <img 
                 src={groupBg} 
                 alt="Team Background" 
                 className="w-full h-full object-cover opacity-30 grayscale contrast-125 scale-105 animate-[pulse_10s_ease-in-out_infinite]" 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-black/50" />
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col items-center justify-center p-8 md:p-16 text-center">
              
              <motion.div 
                initial={{ rotateY: 180, scale: 0 }}
                whileInView={{ rotateY: 0, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="mb-10 w-20 h-20 bg-gradient-to-tr from-primary to-cyan-400 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(0,194,255,0.5)]"
              >
                <Quote size={40} className="text-black fill-current" />
              </motion.div>

              <h3 className="text-2xl md:text-4xl lg:text-5xl font-medium text-white leading-tight mb-12 max-w-4xl mx-auto">
                <span className="text-primary font-serif text-6xl opacity-50 absolute -translate-x-6 -translate-y-4">“</span>
                This is due to their excellent service, competitive pricing and customer support. It's thoroughly refreshing to get such a personal touch.
              </h3>

              <div className="relative pl-6 border-l-4 border-primary text-left inline-block">
                <h4 className="text-3xl font-black text-white uppercase tracking-wider">
                  Angilina Marker
                </h4>
                <p className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary font-bold text-sm tracking-[0.3em] mt-2 uppercase">
                  Business CEO
                </p>
              </div>

            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;