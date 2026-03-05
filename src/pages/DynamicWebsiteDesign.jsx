import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Comprehensive icon list verified to prevent ReferenceErrors
import { 
  Database, Layout, Zap, Search, Lock, Users, 
  RefreshCw, Settings, CheckCircle2, ArrowRight, 
  Smartphone, Globe, TrendingUp, Layers, Server
} from "lucide-react";
import { Link } from "react-router-dom";

const DynamicWebsiteDesign = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Dynamic Website Design Company in Delhi | SoftwareBazar" 
        description="SoftwareBazar provides dynamic website design services in Delhi NCR and Noida that allow businesses to manage content easily, engage users better, and scale faster." 
        url="dynamic-website-design" 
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
              Dynamic Website <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Design Company</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  A static website is no longer enough. At SoftwareBazar, we provide dynamic website design services in Delhi NCR and Noida that allow businesses to manage content easily, engage users better, and scale faster.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Our dynamic websites are interactive, database-driven, secure, and performance-optimized, helping your brand grow online.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Get Dynamic <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=2070&auto=format&fit=crop" 
                      alt="Dynamic Database Driven Website" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Database size={16} className="text-primary" /> Live Data Sync
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-[10px] text-green-500 font-bold uppercase">Online</span>
                          </div>
                       </div>
                       <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "96%" }}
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
            Best Dynamic Website Design Services in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              As a trusted dynamic website design company in Noida, SoftwareBazar builds websites that adapt to user behavior, business needs, and future expansion.
            </p>
            <p className="font-bold text-white text-xl">
              Whether you’re a startup or an established business, our solutions are designed for speed, flexibility, and results.
            </p>
          </div>

          {/* --- SECTION 3: WHAT IS DYNAMIC --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
             <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">What Is a Dynamic Website?</h2>
             <p className="text-gray-400 mb-8 text-lg text-center max-w-4xl mx-auto">
                A dynamic website allows you to update content without technical knowledge and display real-time data.
             </p>
             <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { t: "Update content easily", i: RefreshCw },
                  { t: "Manage via admin panel", i: Settings },
                  { t: "Display real-time data", i: Zap },
                  { t: "Integrate databases & APIs", i: Server }
                ].map((item, i) => (
                   <div key={i} className="flex flex-col items-center gap-4 p-6 bg-black/40 border border-white/5 rounded-2xl text-center">
                      <item.i className="text-primary" size={32} />
                      <span className="text-xs font-bold uppercase tracking-widest text-gray-300">{item.t}</span>
                   </div>
                ))}
             </div>
             <p className="mt-8 text-center text-primary font-bold italic">Our dynamic website design services in Delhi NCR give you complete control over your website.</p>
          </div>

          {/* --- SECTION 4: WHY CHOOSE US --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar for Dynamic Design?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             We don’t just design websites—we build smart digital platforms.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              "Expert dynamic website designers in Noida",
              "Custom admin dashboard",
              "Secure database integration",
              "SEO-friendly dynamic structure",
              "Fast loading & mobile-responsive design",
              "Scalable architecture for future growth"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>

          {/* --- SECTION 5: OUR SERVICES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Dynamic Website Design Solutions
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-secondary" /> Custom Dynamic Website Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Tailor-made dynamic websites built specifically for your business model and audience.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layers size={32} className="text-primary" /> CMS-Based Dynamic Websites
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">User-friendly content management systems for easy updates and control.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Globe size={32} className="text-secondary" /> Business Dynamic Website Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Professional business websites with advanced features and backend control.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <RefreshCw size={32} className="text-primary" /> Dynamic Website Redesign
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Upgrade outdated websites into modern, fast, and SEO-optimized dynamic platforms.</p>
              </div>
          </div>

          {/* --- SECTION 6: SEO & AUDIENCE --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">SEO-Optimized Dynamic Design</h2>
                <p className="text-gray-300 mb-8 text-lg">Our dynamic website design services in Noida follow best SEO practices:</p>
                <div className="space-y-4">
                   {[
                     "Clean and crawlable URLs", "Optimized page speed", 
                     "Mobile-first development", "Schema-ready structure", 
                     "Secure HTTPS integration"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Search size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">This helps your website rank higher on Google and convert more visitors.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Dynamic Websites for All</h2>
                <p className="text-gray-300 mb-8 text-lg">We build dynamic websites for:</p>
                <div className="space-y-4">
                   {[
                     "Startups", "Small & medium businesses", 
                     "Corporate companies", "Service providers", 
                     "E-commerce brands"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Users size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Every project is custom-planned and performance-focused.</p>
             </div>
          </div>

          {/* --- SECTION 7: WHY IMPORTANT --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white text-center">Why Dynamic Website Design Is Important</h2>
            <p className="text-gray-300 mb-12 text-lg text-center max-w-4xl mx-auto">Dynamic websites help businesses save time, improve engagement, and stay competitive.</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
               {[
                  { t: "Save time on updates", i: RefreshCw },
                  { t: "Improve user engagement", i: Users },
                  { t: "Scale functionality easily", i: TrendingUp },
                  { t: "Enhance SEO performance", i: Search },
                  { t: "Stay competitive online", i: Globe }
               ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-3 p-6 bg-black/40 rounded-2xl border border-white/5 text-center">
                     <item.i className="text-primary" size={32} />
                     <p className="text-xs font-bold uppercase tracking-widest text-gray-400">{item.t}</p>
                  </div>
               ))}
            </div>
            <p className="mt-10 text-center text-gray-400 font-medium italic">"With SoftwareBazar, your website works smarter—not harder."</p>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with SoftwareBazar</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re looking for a reliable dynamic website design company in Noida, SoftwareBazar is your partner. We build smart, scalable digital platforms.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Launch Dynamic Site <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default DynamicWebsiteDesign;