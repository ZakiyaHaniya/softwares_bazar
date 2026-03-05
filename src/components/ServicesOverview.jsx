import React, { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Search, Palette, Monitor, Smartphone, ArrowRight } from "lucide-react";

// Content extracted exactly from your images
const servicesData = [
  {
    id: 1,
    title: "SEO & CONTENT WRITING",
    desc: "The skilled team at Softwaresbazar comprises experienced SEO professionals who excel in all aspects of SEO.",
    icon: Search,
    accent: "cyan"
  },
  {
    id: 2,
    title: "GRAPHIC DESIGNING",
    desc: "Graphic design serves as a crucial aspect of both businesses and our daily lives across diverse avenues. With innovation",
    icon: Palette,
    accent: "green"
  },
  {
    id: 3,
    title: "WEBSITE DEVELOPMENT",
    desc: "Digital marketing is the practice of promoting products or services using digital technologies.",
    icon: Monitor,
    accent: "cyan"
  },
  {
    id: 4,
    title: "MOBILE APPLICATION",
    desc: "Mobile application development is the process of making software for smartphones.",
    icon: Smartphone,
    accent: "green"
  },
];

// --- Premium 3D Card Component ---
const ServiceCard3D = ({ data, index }) => {
  const ref = useRef(null);
  
  // Motion Values for Mouse Tracking
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth Spring Physics
  const mouseX = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseY = useSpring(y, { stiffness: 300, damping: 30 });

  function handleMouseMove({ clientX, clientY, currentTarget }) {
    let { left, top, width, height } = currentTarget.getBoundingClientRect();
    let xPosition = clientX - left;
    let yPosition = clientY - top;
    
    // Normalize coordinates for tilt calculation
    const xPct = (xPosition / width - 0.5) * 2; // -1 to 1
    const yPct = (yPosition / height - 0.5) * 2; // -1 to 1

    x.set(xPosition);
    y.set(yPosition);
    
    // Set tilt values
    rotateX.set(yPct * -10); // Tilt up/down
    rotateY.set(xPct * 10);  // Tilt left/right
  }

  const rotateX = useSpring(0, { stiffness: 300, damping: 30 });
  const rotateY = useSpring(0, { stiffness: 300, damping: 30 });

  // Dynamic Spotlight Gradient
  const bg = useMotionTemplate`radial-gradient(
    400px circle at ${mouseX}px ${mouseY}px,
    rgba(255, 255, 255, 0.1),
    transparent 80%
  )`;

  const Icon = data.icon;
  const isCyan = data.accent === "cyan";

  return (
    <motion.div
      style={{ perspective: 1000 }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="h-full"
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => { x.set(0); y.set(0); rotateX.set(0); rotateY.set(0); }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`group relative h-full bg-[#0a0a0a] border border-white/10 hover:border-white/20 rounded-2xl p-8 overflow-hidden transition-colors duration-500`}
      >
        {/* Mouse Follow Spotlight */}
        <motion.div
          style={{ background: bg }}
          className="absolute inset-0 z-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100 pointer-events-none"
        />

        {/* Floating Icon Container */}
        <motion.div
          style={{ transform: "translateZ(40px)" }}
          className={`w-16 h-16 mb-6 rounded-xl flex items-center justify-center border transition-all duration-300 ${
            isCyan 
              ? 'border-primary/30 bg-primary/10 text-primary group-hover:bg-primary group-hover:text-black' 
              : 'border-secondary/30 bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-black'
          }`}
        >
          <Icon size={32} />
        </motion.div>

        {/* Text Content */}
        <motion.h3 
          style={{ transform: "translateZ(30px)" }} 
          className="text-2xl font-black text-white mb-4 uppercase tracking-wider"
        >
          {data.title}
        </motion.h3>
        <motion.p 
          style={{ transform: "translateZ(20px)" }} 
          className="text-gray-400 text-sm leading-relaxed"
        >
          {data.desc}
        </motion.p>

        {/* Decorative Corner Accent */}
        <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${isCyan ? 'from-primary/20' : 'from-secondary/20'} to-transparent blur-2xl -z-10`} />
      </motion.div>
    </motion.div>
  );
};

const ServicesOverview = () => {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 lg:sticky lg:top-32"
          >
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-8">
              Let's Make Something <br /> 
              Best <span className="text-primary">Together</span>
            </h2>
            
            <div className="border-l-4 border-secondary pl-6 py-2 mb-8">
              <p className="text-lg text-gray-400 leading-relaxed">
                We are committed to providing our customers with exceptional service while offering our employees the best training.
              </p>
            </div>
            
            <div className="hidden lg:block">
               {/* Decorative Abstract Element */}
               <div className="w-24 h-24 border-2 border-dashed border-white/10 rounded-full animate-[spin_10s_linear_infinite]" />
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Service Cards Grid */}
          <div className="lg:col-span-3 grid md:grid-cols-2 gap-6">
            {servicesData.map((item, index) => (
              <ServiceCard3D key={item.id} data={item} index={index} />
            ))}
          </div>
        </div>

        {/* BOTTOM CTA: Strip */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-24 p-8 md:p-12 bg-[#0a0a0a] border border-white/10 border-l-4 border-l-primary rounded-r-3xl flex flex-col md:flex-row items-center justify-between relative overflow-hidden group"
        >
           {/* Animated Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          
          <div className="mb-8 md:mb-0 relative z-10 text-center md:text-left">
            <p className="text-2xl md:text-2xl font-bold text-white font-serif tracking-wide italic">
              You Want To Check All Services Click This Button Now
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 194, 255, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="relative z-10 px-10 py-4 bg-primary text-black font-black uppercase tracking-widest rounded shadow-lg flex items-center gap-3 transition-all"
          >
            Get Quote <ArrowRight size={20} />
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
};

export default ServicesOverview;