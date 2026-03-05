import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Comprehensive icon list verified to prevent ReferenceErrors
import { 
  PenTool, Palette, ImageIcon, Instagram, Package, 
  Film, Layout, CheckCircle2, ArrowRight, Zap, 
  Target, Search, Brush, Monitor, Sparkles, Layers
} from "lucide-react";
import { Link } from "react-router-dom";

const GraphicDesigning = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Graphic Design Services | SoftwareBazar" 
        description="SoftwareBazar offers professional graphic design services in Delhi NCR and Noida, including brand identity, social media graphics, and motion graphics." 
        url="graphic-designing" 
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Poppins']">
        
        {/* --- SECTION 1: HERO (Centered Heading) --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-24">
          
          <div className="mb-24">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }} 
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight text-center"
            >
              Graphic Designing <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Services</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Visual storytelling isn’t just nice to have — it’s essential. We combine <span className="text-white font-bold">creativity with strategy</span> to craft designs that not only look good but also work for your business goals.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Our graphic design services in Delhi NCR and Noida help you stand out, communicate clearly, and leave a lasting impression.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Create My Brand <ArrowRight size={18} />
                </Link>
              </div>

              {/* Right Column: Image with Overlay */}
              <motion.div 
                 initial={{ opacity: 0, x: 30 }} 
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="relative"
              >
                 <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                    <img 
                      src="https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=2071&auto=format&fit=crop" 
                      alt="Professional Graphic Design Workspace" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Palette size={16} className="text-primary" /> Visual Identity
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-pink-500 animate-pulse" />
                            <span className="text-[10px] text-pink-500 font-bold uppercase">Pixel Perfect</span>
                          </div>
                       </div>
                       <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "99%" }}
                            transition={{ duration: 1.5, delay: 0.5 }}
                            className="h-full bg-secondary rounded-full" 
                          />
                       </div>
                    </div>
                 </div>
                 <div className="absolute -inset-6 bg-primary/20 blur-3xl -z-10 rounded-full opacity-40 animate-pulse" />
              </motion.div>
            </div>
          </div>

          <div className="w-full h-px bg-white/10 mb-20" />

          {/* --- SECTION 2: LEADING COMPANY --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Leading Graphic Design Company in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              SoftwareBazar is a trusted graphic design company in Noida, helping brands transform their vision into high-impact visuals. We specialize in brand identity, marketing collateral, and motion graphics that elevate your presence and strengthen brand recall.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-4">Why Professional Design Matters?</h3>
               <p className="text-gray-400 mb-6 text-base">
                  Design is the silent ambassador of your brand. Consistent and high-quality visuals build trust and recognition across all platforms.
               </p>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                     { t: "Critical First Impressions", i: Target },
                     { t: "Increased Brand Recall", i: Sparkles },
                     { t: "Higher Conversion Rates", i: Zap }
                  ].map((item, i) => (
                     <div key={i} className="flex flex-col items-center gap-2 p-4 bg-black/40 rounded-xl text-center">
                        <item.i size={24} className="text-secondary" />
                        <span className="text-xs font-bold uppercase text-gray-200">{item.t}</span>
                     </div>
                  ))}
               </div>
            </div>
          </div>

          {/* --- SECTION 3: WHY CHOOSE US --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar for Design?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             We combine artistic talent with market strategy to deliver exceptional results.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              "Brand Identity Experts",
              "Creative Strategy & Research",
              "Print & Digital Ready Assets",
              "Dynamic Motion Graphics",
              "Consistent Visual Language",
              "Fast Turnaround & Delivery"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>

          {/* --- SECTION 4: OUR SERVICES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Graphic Design Solutions
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Brush size={32} className="text-secondary" /> Brand Identity
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We create unique logos, color palettes, and typography to build a visual identity that resonates with your audience.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layers size={32} className="text-primary" /> Marketing Collateral
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Brochures, flyers, business cards, or banners. We design materials that are essential for print and digital promotions.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Instagram size={32} className="text-secondary" /> Social Media Graphics
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">In today’s online world, visuals matter. We design posts, banners, and infographics that stop the scroll and engage.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-primary" /> UI / UX Visuals
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Good design goes beyond beauty. We create visual mockups and layouts that are clean, intuitive, and visually appealing.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Package size={32} className="text-secondary" /> Packaging Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Great packaging elevates perceived value. We design labels, boxes, and product mockups to make your physical products stand out.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Film size={32} className="text-primary" /> Motion Graphics
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Movement captures attention. We offer animated logos and video intros that draw the eye and tell your story dynamically.</p>
              </div>
          </div>

          {/* --- SECTION 5: THE PROCESS --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white text-center">Our Creative Process</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
               {[
                  { t: "Discovery", d: "Understanding your brand and goals.", s: "01" },
                  { t: "Concept", d: "Creating initial sketches and ideas.", s: "02" },
                  { t: "Execution", d: "High-fidelity design and detailing.", s: "03" },
                  { t: "Delivery", d: "Final files in all necessary formats.", s: "04" }
               ].map((step, i) => (
                  <div key={i} className="relative p-6 bg-black/40 rounded-2xl border border-white/5 group hover:border-primary/50 transition-colors">
                     <span className="text-5xl font-black text-white/5 absolute top-4 right-4 group-hover:text-primary/10 transition-colors">{step.s}</span>
                     <h3 className="text-xl font-bold text-white mb-2 uppercase">{step.t}</h3>
                     <p className="text-sm text-gray-400 leading-relaxed">{step.d}</p>
                  </div>
               ))}
            </div>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Ready to Look Your Best?</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re looking for professional graphic design services in Delhi NCR and Noida, SoftwareBazar is your creative partner.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Start Project <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default GraphicDesigning;