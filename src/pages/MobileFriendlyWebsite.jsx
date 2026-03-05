import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Comprehensive icon list verified to prevent ReferenceErrors
import { 
  Smartphone, Tablet, Monitor, Zap, Search, CheckCircle2, 
  ArrowRight, Layout, Globe, TrendingUp, MousePointer2, 
  Users, Rocket, ShieldCheck, BarChart3
} from "lucide-react";
import { Link } from "react-router-dom";

const MobileFriendlyDesign = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Mobile-Friendly Website Design Company in Delhi | SoftwareBazar" 
        description="SoftwareBazar offers mobile-friendly website design services in Delhi NCR and Noida ensuring your website looks perfect, loads fast, and works smoothly on all devices." 
        url="mobile-friendly-website-design" 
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
              Mobile-Friendly Website <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Design Company</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Today, most users visit websites from their phones. At SoftwareBazar, we offer mobile-friendly website design services in Delhi NCR and Noida that ensure your website looks perfect, loads fast, and works smoothly on all devices.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Our mobile-optimized websites help businesses improve user experience, search rankings, and conversions.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Go Mobile <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1555421689-491a97ff2040?q=80&w=2070&auto=format&fit=crop" 
                      alt="Mobile Friendly Responsive Design" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Smartphone size={16} className="text-primary" /> Device Adaptability
                          </div>
                          <div className="flex gap-2">
                             <Smartphone size={14} className="text-white" />
                             <Tablet size={14} className="text-gray-400" />
                             <Monitor size={14} className="text-gray-400" />
                          </div>
                       </div>
                       <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "100%" }}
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
            Best Mobile Friendly Website Design Services in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              As a trusted mobile friendly website design company in Noida, SoftwareBazar creates websites that automatically adapt to smartphones, tablets, and desktops—without compromising design or performance.
            </p>
            <p className="font-bold text-white text-xl">
              We follow a mobile-first approach, ensuring your website performs exceptionally on smaller screens.
            </p>
          </div>

          {/* --- SECTION 3: WHAT IS & WHY CHOOSE --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">What Is a Mobile-Friendly Website?</h2>
                <div className="space-y-4">
                   {[
                     { t: "Adjusts layout for all screen sizes", i: Layout },
                     { t: "Loads fast on mobile networks", i: Zap },
                     { t: "Has easy navigation and readable text", i: MousePointer2 },
                     { t: "Improves Google ranking (mobile-first)", i: TrendingUp }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <item.i size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{item.t}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-sm text-gray-500 italic">Our mobile-friendly web design services in Delhi NCR ensure your site meets all modern standards.</p>
             </div>

             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Why Choose SoftwareBazar?</h2>
                <p className="text-gray-400 mb-8 text-base">We design websites for real users, not just screens. Our advantages:</p>
                <div className="grid grid-cols-1 gap-4">
                   {[
                     "Mobile-first website designers in Noida",
                     "Fully responsive layouts",
                     "Fast loading speed optimization",
                     "Touch-friendly UI/UX",
                     "SEO-optimized mobile structure",
                     "Cross-browser & device compatibility"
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
            Our Mobile-Friendly Website Solutions
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Smartphone size={32} className="text-secondary" /> Responsive Website Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Websites that automatically adapt to mobile, tablet, and desktop screens.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-primary" /> Mobile-Optimized Business Websites
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Professional designs focused on conversions and customer engagement.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Zap size={32} className="text-secondary" /> Mobile Website Redesign
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Transform outdated websites into modern, mobile-friendly platforms.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Search size={32} className="text-primary" /> SEO-Ready Mobile Websites
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Designed to rank better on Google with improved mobile usability.</p>
              </div>
          </div>

          {/* --- SECTION 5: SEO BENEFITS & AUDIENCE --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">SEO Benefits of Mobile Design</h2>
                <p className="text-gray-300 mb-8 text-lg">Google prefers mobile-optimized websites—and we build exactly that. Our services help you:</p>
                <div className="space-y-4">
                   {[
                     "Rank higher on Google", "Reduce bounce rate", 
                     "Increase session time", "Improve lead generation", 
                     "Boost mobile conversions"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <TrendingUp size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">For All Businesses</h2>
                <p className="text-gray-300 mb-8 text-lg">We design mobile-friendly websites for:</p>
                <div className="grid grid-cols-2 gap-4">
                   {[
                     "Startups", "Small & medium businesses", 
                     "Corporate companies", "E-commerce stores", 
                     "Service providers"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Users size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Each website is customized to business goals and user behavior.</p>
             </div>
          </div>

          {/* --- SECTION 6: IMPORTANCE --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white text-center">Why Mobile-Friendly Websites Are Important</h2>
            <p className="text-gray-300 mb-12 text-lg text-center max-w-4xl mx-auto">A mobile-friendly website helps you future-proof your online presence.</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
               {[
                  { t: "Reach more customers", i: Globe },
                  { t: "Improve user experience", i: MousePointer2 },
                  { t: "Increase inquiries", i: BarChart3 },
                  { t: "Stay ahead of competitors", i: Rocket },
                  { t: "Future-proof presence", i: ShieldCheck }
               ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-3 p-6 bg-black/40 rounded-2xl border border-white/5 text-center">
                     <item.i className="text-primary" size={32} />
                     <p className="text-xs font-bold uppercase tracking-widest text-gray-400">{item.t}</p>
                  </div>
               ))}
            </div>
            <p className="mt-10 text-center text-gray-400 font-medium italic">"With SoftwareBazar, your website works perfectly—everywhere."</p>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with SoftwareBazar</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re looking for a trusted mobile friendly website design company in Noida, SoftwareBazar is here to help.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Start Designing <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default MobileFriendlyDesign;