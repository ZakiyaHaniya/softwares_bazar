import React from "react";
import { motion } from "framer-motion";
import TiltCard from "./TiltCard"; 
import { 
  CheckCircle, 
  Award, 
  BarChart3, 
  ShieldCheck, 
} from "lucide-react"; // Icons included to fix ReferenceErrors

// Asset imports - Verify these paths are correct in your local structure
import teamImage from '../assets/team-image.jpg'; 
import womanImage from '../assets/woman-on-phone.jpg'; 

const AgencyInfo = () => {
  const features = [
    "Self-contained, state-of-the-art time clock",
    "Scalability of up to 500 employees per time clock",
    "The ability to connect up to 32 time clocks",
    "Employee self-enrollment"
  ];

  // Animation variants for the diagonal floating effect
  const floatingAnimation = (delay = 0) => ({
    initial: { y: 0, opacity: 0, scale: 0.9 },
    animate: { 
      y: [0, -20, 0],
      opacity: 1,
      scale: 1,
      transition: { 
        y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay },
        opacity: { duration: 0.8, delay },
        scale: { duration: 0.8, delay }
      }
    }
  });

  return (
    <section className="py-24 bg-black relative overflow-hidden font-['Montserrat']">
      {/* Dynamic Background Accents */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          {/* --- LEFT SIDE: DIAGONAL 3D CARD STACK --- */}
          <div className="relative w-full max-w-lg mx-auto lg:max-w-none h-[450px] md:h-[550px] lg:h-[650px] flex items-center justify-center">
            
            {/* BACK CARD: Team Image (Top-Left Position) */}
            <motion.div
              variants={floatingAnimation(0)}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="absolute top-0 left-0 w-[75%] z-10"
            >
              <TiltCard>
                <div className="p-1.5 bg-gradient-to-br from-primary/40 to-black rounded-3xl shadow-2xl overflow-hidden group border border-white/10">
                  <img 
                    src={teamImage} 
                    alt="SoftwaresBazar Team" 
                    className="w-full h-[300px] md:h-[400px] object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
              </TiltCard>
            </motion.div>

            {/* FRONT CARD: Woman Image (Bottom-Right Position) */}
            <motion.div
              variants={floatingAnimation(0.5)} // Delayed to create "staggered" float
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="absolute bottom-0 right-0 w-[75%] z-20"
            >
              <TiltCard>
                <div className="p-1.5 bg-gradient-to-br from-secondary/40 to-black rounded-3xl shadow-2xl overflow-hidden group border border-white/10">
                  <img 
                    src={womanImage} 
                    alt="Client Engagement" 
                    className="w-full h-[300px] md:h-[400px] object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
              </TiltCard>
            </motion.div>
          </div>

          {/* RIGHT SIDE: TEXT CONTENT */}
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 border border-primary/30 bg-primary/10 rounded-full text-xs font-bold uppercase tracking-widest text-primary">
               Innovative Digital Solutions
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-8 uppercase tracking-tighter">
              Great Design <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">SoftwaresBazar</span> <br />
              & Development Agency
            </h2>
            
            <p className="text-lg text-gray-400 mb-8 leading-relaxed">
              We take a customer-centric approach to website development, understanding your specific goals before starting the design process.  Our seasoned developers ensure every aspect of your site aligns with your brand identity. 
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3 group">
                  <CheckCircle className="text-secondary w-5 h-5 mt-1 shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-gray-300 text-sm font-medium leading-snug">{feature}</span>
                </div>
              ))}
            </div>

            {/* Achievement Badges */}
            <div className="flex flex-wrap gap-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <Award className="text-primary w-10 h-10 p-2 bg-primary/10 rounded-xl" />
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Top Rated Agency</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-secondary w-10 h-10 p-2 bg-secondary/10 rounded-xl" />
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Secure Solutions</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AgencyInfo;