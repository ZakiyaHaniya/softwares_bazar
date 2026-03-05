import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Comprehensive icon list verified to prevent ReferenceErrors
import { 
  Palette, MousePointer2, Layout, Smartphone, PenTool, 
  Search, CheckCircle2, ArrowRight, Zap, RefreshCw, 
  Monitor, Layers, UserCheck, TrendingUp, Heart
} from "lucide-react";
import { Link } from "react-router-dom";

const UiUxDesign = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="UI/UX Design Company in Delhi NCR | SoftwareBazar" 
        description="SoftwareBazar provides professional UI/UX design services in Delhi NCR and Noida that create intuitive, engaging, and conversion-focused digital experiences." 
        url="ui-ux-design-company" 
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Poppins']">
        
        {/* --- MAIN CONTENT START --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-24">
          
          {/* --- SECTION 1: HERO (Centered Heading) --- */}
          <div className="mb-24">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }} 
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight text-center"
            >
              UI/UX Design <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Company</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Great design isn’t just about looks—it’s about experience. At SoftwareBazar, we provide professional UI/UX design services in Delhi NCR and Noida that create intuitive, engaging, and conversion-focused digital experiences.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Our UI/UX designs help users navigate easily, interact smoothly, and convert faster.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Start Designing <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=2070&auto=format&fit=crop" 
                      alt="UI/UX Design Process and Wireframing" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Palette size={16} className="text-primary" /> User Experience
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-pink-500" />
                            <div className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                          </div>
                       </div>
                       <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "98%" }}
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

          {/* --- SECTION 2: BEST SERVICES --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Best UI/UX Design Services in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              As a leading UI/UX design company in Noida, SoftwareBazar blends creativity with user behavior insights to design interfaces that are simple, modern, and result-driven.
            </p>
            <p className="font-bold text-white text-xl">
              Whether it’s a website, mobile app, or web application—we design experiences users love.
            </p>
          </div>

          {/* --- SECTION 3: WHAT IS & WHY CHOOSE --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">What Is UI/UX Design?</h2>
                <div className="space-y-4">
                   {[
                     { t: "Clean and attractive layouts", i: Layout },
                     { t: "Easy navigation", i: MousePointer2 },
                     { t: "Smooth user journeys", i: TrendingUp },
                     { t: "Better engagement and retention", i: Heart }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <item.i size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{item.t}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-sm text-gray-500 italic">UI (User Interface) focuses on visual design, while UX (User Experience) focuses on usability and interaction.</p>
             </div>

             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Why Choose SoftwareBazar?</h2>
                <p className="text-gray-400 mb-8 text-base">We design with users in mind—and business goals at heart. Why clients trust us:</p>
                <div className="grid grid-cols-1 gap-4">
                   {[
                     "Expert UI/UX designers in Noida",
                     "User-centric design approach",
                     "Wireframing & prototyping",
                     "Mobile-first UI/UX design",
                     "Conversion-focused layouts",
                     "Consistent branding & visuals"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-white/5 border border-white/5 rounded-xl hover:border-primary/30 transition-colors">
                         <CheckCircle2 className="text-secondary shrink-0" size={18} />
                         <span className="text-gray-300 text-sm font-medium">{text}</span>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          {/* --- SECTION 4: OUR SERVICES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our UI/UX Design Services
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-secondary" /> Website UI/UX Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Modern, responsive, and easy-to-use website interfaces.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Smartphone size={32} className="text-primary" /> Mobile App UI/UX Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">User-friendly mobile app designs optimized for engagement.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layers size={32} className="text-secondary" /> Web App UI/UX Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Complex dashboards and web apps designed for clarity and usability.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <RefreshCw size={32} className="text-primary" /> UI/UX Redesign Services
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Improve existing designs for better performance and user satisfaction.</p>
              </div>
          </div>

          {/* --- SECTION 5: SEO & INDUSTRIES --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">SEO & Performance Focus</h2>
                <p className="text-gray-300 mb-8 text-lg">Our UI/UX design services in Noida support SEO and performance by:</p>
                <div className="space-y-4">
                   {[
                     "Reducing bounce rate", "Improving page interaction", 
                     "Enhancing mobile usability", "Creating clear content hierarchy", 
                     "Supporting faster load times"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Zap size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">Good UX directly improves search engine rankings.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">For All Industries</h2>
                <p className="text-gray-300 mb-8 text-lg">We provide UI/UX design services for:</p>
                <div className="grid grid-cols-2 gap-4">
                   {[
                     "Startups", "E-commerce businesses", 
                     "SaaS platforms", "Corporate websites", 
                     "Service-based companies"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Monitor size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Each design is tailored to industry-specific user behavior.</p>
             </div>
          </div>

          {/* --- SECTION 6: IMPORTANCE --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white text-center">Why UI/UX Design Is Crucial</h2>
            <p className="text-gray-300 mb-12 text-lg text-center max-w-4xl mx-auto">With SoftwareBazar, design becomes a growth tool.</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
               {[
                  { t: "Increase user engagement", i: MousePointer2 },
                  { t: "Improve conversion rates", i: TrendingUp },
                  { t: "Build brand trust", i: UserCheck },
                  { t: "Reduce user drop-offs", i: Search },
                  { t: "Deliver better experiences", i: PenTool }
               ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-3 p-6 bg-black/40 rounded-2xl border border-white/5 text-center">
                     <item.i className="text-primary" size={32} />
                     <p className="text-xs font-bold uppercase tracking-widest text-gray-400">{item.t}</p>
                  </div>
               ))}
            </div>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Start Your UI/UX Project Today</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              Looking for a professional UI/UX design company in Noida or Delhi NCR? SoftwareBazar delivers intuitive, engaging, and conversion-focused designs.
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

export default UiUxDesign;