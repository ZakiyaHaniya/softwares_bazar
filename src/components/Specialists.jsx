import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import { Link } from 'react-router-dom';

// --- IMAGES & VIDEO ---
import specialistImage from '../assets/specialist.png'; 
import agencyVideo from '../assets/Agency Video.mp4'; 

const Specialists = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[500px] bg-gradient-to-r from-primary/5 to-transparent -skew-y-3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center">
          
          {/* LEFT: Image & Video Trigger */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative w-full lg:w-3/5"
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
              {/* Image Overlay Gradient */}
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500 z-10" />
              
              <img 
                src={specialistImage} 
                alt="Business Specialists" 
                className="w-full h-[400px] md:h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700" 
              />

              {/* Play Button */}
              <motion.button
                onClick={() => setIsVideoOpen(true)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-20 h-20 bg-primary/90 text-black rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(0,194,255,0.6)] animate-pulse hover:animate-none backdrop-blur-md cursor-pointer"
              >
                <Play fill="currentColor" size={32} className="ml-1" />
              </motion.button>
              
              {/* Decorative Square */}
              <div className="absolute top-8 right-8 w-20 h-20 border-t-4 border-r-4 border-primary z-20" />
            </div>
          </motion.div>

          {/* RIGHT: Overlapping Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2 lg:-ml-20 mt-8 lg:mt-0 relative z-30"
          >
            <div className="bg-[#0f0f0f] border border-white/10 p-8 md:p-12 rounded-2xl shadow-2xl relative overflow-hidden">
              <div className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-gradient-to-br from-white/5 to-transparent rotate-45 pointer-events-none" />

              <h2 className="text-3xl md:text-4xl font-black text-white mb-6 leading-tight">
                We Are Specialists <br />
                In <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Business Way</span>
              </h2>

              <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                We believe that success is achieved through a highly collaborative interaction, so that we can work together to identify and evaluate opportunities beyond your current operations.
              </p>

              <p className="text-gray-500 text-sm leading-relaxed mb-8 border-l-2 border-white/10 pl-4">
                There are many variations of passages the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.
              </p>

              <Link to="/about">
                <motion.button
                  whileHover={{ x: 5 }}
                  className="text-primary font-bold uppercase tracking-widest text-sm flex items-center gap-2 group"
                >
                  Learn More About Us <span className="w-8 h-[2px] bg-primary group-hover:w-12 transition-all" />
                </motion.button>
              </Link>
            </div>
          </motion.div>

        </div>
      </div>

      {/* --- 3D PORTRAIT VIDEO MODAL --- */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/90 backdrop-blur-lg p-4 perspective-[2000px]" // High perspective for 3D effect
            onClick={() => setIsVideoOpen(false)}
          >
            
            {/* 3D Animated Container */}
            <motion.div
              // Start: Tilted back, small, transparent
              initial={{ rotateX: 45, scale: 0.5, opacity: 0, y: 100 }}
              // End: Flat, full size, visible
              animate={{ rotateX: 0, scale: 1, opacity: 1, y: 0 }}
              // Exit: Tilt forward, small
              exit={{ rotateX: -45, scale: 0.5, opacity: 0, y: 100 }}
              transition={{ type: "spring", damping: 20, stiffness: 100 }}
              
              // PORTRAIT DIMENSIONS: h-[85vh] + aspect-[9/16]
              className="relative h-[80vh] md:h-[85vh] aspect-[9/16] bg-black rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,194,255,0.3)] border border-white/10"
              
              onClick={(e) => e.stopPropagation()} 
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-4 right-4 z-50 p-2 bg-black/50 text-white rounded-full hover:bg-primary hover:text-black transition-colors"
              >
                <X size={24} />
              </button>
              
              {/* Video Player */}
              <video 
                src={agencyVideo} 
                controls 
                autoPlay 
                // object-cover ensures it fills the portrait space completely
                className="w-full h-full object-cover"
              >
                Your browser does not support the video tag.
              </video>

              {/* Decorative Glow */}
              <div className="absolute inset-0 border-[3px] border-white/5 rounded-3xl pointer-events-none" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Specialists;