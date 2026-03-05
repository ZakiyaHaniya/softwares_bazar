import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

// --- 1. Background Block Component (Navbar Style) ---
const BackgroundBlock = ({ color, delay }) => {
  const top = Math.random() * 100;
  const left = Math.random() * 100;
  const size = Math.random() * 20 + 10; 
  const pathSize = Math.random() * 100 + 50; 

  return (
    <motion.div
      className={`absolute rounded-sm backdrop-blur-sm ${
        color === 'green' 
          ? 'bg-secondary/30 border border-secondary/50 shadow-[0_0_15px_rgba(139,197,63,0.5)]' 
          : 'bg-primary/30 border border-primary/50 shadow-[0_0_15px_rgba(0,194,255,0.5)]'
      }`}
      style={{ 
        width: size, 
        height: size, 
        top: `${top}%`, 
        left: `${left}%` 
      }}
      initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
      animate={{ 
        opacity: [0, 1, 1, 1, 0],
        scale: [0, 1, 1, 1, 0],
        x: [0, pathSize, pathSize, 0, 0],
        y: [0, 0, pathSize, pathSize, 0],
        rotate: [0, 90, 180, 270, 360]
      }}
      transition={{
        duration: Math.random() * 10 + 10,
        repeat: Infinity,
        ease: "linear",
        times: [0, 0.25, 0.5, 0.75, 1],
        delay: delay
      }}
    />
  );
};

// Updated Headlines with Theme Highlighting
const HEADLINES = [
  {
    id: 1,
    line1: "Smart Web Development",
    line2: "And Design Agency",
    highlight: "Design Agency" // This part turns Green/Cyan
  },
  {
    id: 2,
    line1: "Top Most Trusted Agency",
    line2: "For SEO And SMO",
    highlight: "SEO And SMO" // This part turns Green/Cyan
  }
];

const Hero = () => {
  const container = useRef();
  const btnRef = useRef();
  const navigate = useNavigate();

  useGSAP(() => {
    const tl = gsap.timeline({ repeat: -1 });
    const headlines = gsap.utils.toArray(".headline-wrapper");

    gsap.set(headlines, { autoAlpha: 0 });
    gsap.set(".char-3d", { z: 500, opacity: 0, scale: 0, rotationX: 180 });

    headlines.forEach((headline) => {
      const chars = headline.querySelectorAll(".char-3d");
      
      tl.set(headline, { autoAlpha: 1, zIndex: 10 })
        .fromTo(chars, 
          { 
            x: () => gsap.utils.random(-200, 200),
            y: () => gsap.utils.random(-100, 100),
            z: () => gsap.utils.random(200, 500),
            rotationX: () => gsap.utils.random(-180, 180),
            opacity: 0,
            scale: 0 
          },
          {
            x: 0, y: 0, z: 0, rotationX: 0, opacity: 1, scale: 1,
            duration: 1.5,
            stagger: { amount: 0.5, from: "random" },
            ease: "elastic.out(1, 0.5)"
          }
        )
        // Pulse Effect: White -> Theme Colors
        .to(chars, {
          z: 50,
          textShadow: "0 0 30px rgba(0, 194, 255, 0.8)",
          duration: 2,
          yoyo: true,
          repeat: 1,
          ease: "sine.inOut"
        })
        .to(chars, {
          scale: 0, z: -500, rotationZ: 360, opacity: 0,
          duration: 0.8,
          stagger: { amount: 0.2, from: "center" },
          ease: "back.in(2)"
        })
        .set(headline, { autoAlpha: 0, zIndex: 0 });
    });

    // Magnetic Button Logic
    const btn = btnRef.current;
    const handleMouseMove = (e) => {
      const { left, top, width, height } = btn.getBoundingClientRect();
      gsap.to(btn, { x: (e.clientX - left - width/2)*0.5, y: (e.clientY - top - height/2)*0.5, duration: 0.3 });
    };
    const handleMouseLeave = () => gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });

    btn.addEventListener("mousemove", handleMouseMove);
    btn.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      btn.removeEventListener("mousemove", handleMouseMove);
      btn.removeEventListener("mouseleave", handleMouseLeave);
    };

  }, { scope: container });

  const splitText = (text, highlightText) => {
    // Check if the current word is part of the highlight phrase
    const isHighlight = highlightText.includes(text) || text.includes(highlightText);
    
    return text.split("").map((char, i) => (
      <span 
        key={i} 
        className={`char-3d inline-block transform-style-3d ${char === " " ? "w-4" : ""} ${
          isHighlight 
            ? 'text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary font-extrabold drop-shadow-[0_0_15px_rgba(0,194,255,0.5)]' 
            : 'text-white'
        }`}
        style={{ backfaceVisibility: 'hidden' }}
      >
        {char}
      </span>
    ));
  };

  return (
    <section ref={container} className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden perspective-1000">
      
      {/* 1. BACKGROUND: Moving Blocks (Cyan & Green) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <BackgroundBlock 
            key={i} 
            color={i % 2 === 0 ? "cyan" : "green"} 
            delay={i * 0.5} 
          />
        ))}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/40 to-black pointer-events-none" />
      </div>

      <div className="relative z-10 text-center w-full max-w-7xl mx-auto px-4 perspective-1000">
        
        {/* 2. Headlines Container */}
        <div className="relative min-h-[180px] sm:min-h-[240px] md:min-h-[320px] flex items-center justify-center mt-4 sm:mt-8 md:mt-10 px-3 sm:px-4">
          {HEADLINES.map((item) => (
            <div 
              key={item.id} 
              className="headline-wrapper absolute inset-0 flex flex-col items-center justify-center w-full"
            >
              <h1 className="max-w-[90vw] sm:max-w-[95vw] md:max-w-full text-2xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-tight sm:leading-[1.2] md:leading-[1.1] tracking-tight text-center">
                <div className="flex flex-wrap justify-center gap-x-3 sm:gap-x-5 md:gap-x-7">
                  {item.line1.split(" ").map((word, wi) => (
                    <span key={wi} className="inline-block">
                      {splitText(word, item.highlight)}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap justify-center gap-x-3 sm:gap-x-5 md:gap-x-7 mt-2 sm:mt-3">
                  {item.line2.split(" ").map((word, wi) => (
                    <span key={wi} className="inline-block">
                       {splitText(word, item.highlight)}
                     </span>
                  ))}
                </div>
              </h1>
            </div>
          ))}
        </div>

        {/* 3. Button */}
        <div className="mt-12 sm:mt-16 flex justify-center perspective-500">
          <button 
            ref={btnRef}
            onClick={() => navigate('/about')}
            className="group relative px-8 sm:px-12 py-3 sm:py-5 bg-black border-2 border-primary text-white font-black uppercase tracking-widest rounded-full overflow-hidden transition-all hover:shadow-[0_0_50px_rgba(0,194,255,0.6)]"
          >
            <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out z-0" />
            <span className="relative z-10 flex items-center gap-3 group-hover:text-black transition-colors duration-300">
              Discover More <ArrowRight size={20} />
            </span>
          </button>
        </div>

      </div>
    </section>
  );
};

export default Hero;