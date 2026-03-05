import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
import { 
  RefreshCw, Layout, Zap, Search, ShieldCheck, 
  Smartphone, Monitor, BarChart3, CheckCircle2, 
  ArrowRight, Users, Globe, Layers
} from "lucide-react";
import { Link } from "react-router-dom";

const WebsiteRedesigning = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Website Redesigning Company in Delhi NCR | SoftwareBazar" 
        description="SoftwareBazar is a professional website redesigning company in Delhi NCR and Noida, transforming old websites into modern, high-converting platforms." 
        url="website-redesigning" 
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Poppins']">
        
        {/* --- MAIN CONTENT START --- */}
        {/* REDUCED GAP: pt-6 */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-24">
          
          {/* --- SECTION 1: HERO (Centered Heading) --- */}
          <div className="mb-24">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }} 
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              
              className="text-3xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight text-center"
            >
              Website Redesigning <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Services</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Is your website outdated, slow, or not generating leads? A poor website experience can push customers away. SoftwareBazar is a professional website redesigning company in Delhi NCR and Noida, helping businesses transform old, underperforming websites into modern, high-converting, and SEO-friendly digital platforms.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  We don’t just redesign websites—we revamp performance, usability, and visibility to help your business grow online.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Revamp My Website <ArrowRight size={18} />
                </Link>
              </div>

              <motion.div 
                 initial={{ opacity: 0, x: 30 }} 
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="relative"
              >
                 <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                    <img 
                      src="https://images.unsplash.com/photo-1523726491678-bf852e717f6a?q=80&w=2070&auto=format&fit=crop" 
                      alt="Modern Website Interface Redesign" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <RefreshCw size={16} className="text-primary" /> Active Revamp
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                          </div>
                       </div>
                       <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "90%" }}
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

          {/* --- SECTION 2: PROFESSIONAL SERVICES --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Professional Website Redesigning Services in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              At SoftwareBazar, we offer complete website redesigning services in Noida for businesses of all sizes. Whether your website needs a visual refresh, performance improvement, or SEO restructuring, our expert team delivers data-driven redesign solutions.
            </p>
            <p className="font-bold text-white text-xl">
              As a trusted website redesigning company in Delhi NCR, we focus on user experience, speed, and conversions.
            </p>
          </div>

          {/* --- SECTION 3: WHY CHOOSE US --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar for Website Redesigning?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             Redesigning a website requires strategy, not just design. Here’s why businesses trust SoftwareBazar:
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              "Experienced website redesign experts in Noida",
              "Modern, conversion-focused UI/UX design",
              "SEO-friendly website redesign approach",
              "Mobile-first & responsive layouts",
              "Improved website speed & performance",
              "Affordable website redesigning packages",
              "Ongoing support & maintenance"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 font-black uppercase tracking-widest text-sm mb-24">
            We redesign websites with business goals in mind.
          </p>

          {/* --- SECTION 4: SERVICE CATEGORIES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Website Redesigning Services
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-secondary" /> Complete Website UI/UX Redesign
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We modernize your website’s look and feel with clean layouts, intuitive navigation, and engaging design that improves user experience.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Search size={32} className="text-primary" /> SEO-Based Website Redesign
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our SEO-optimized website redesign services in Delhi NCR ensure your website structure, content, and URLs support higher Google rankings.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Smartphone size={32} className="text-secondary" /> Responsive Website Redesign
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We redesign websites to be fully responsive, delivering a seamless experience across mobiles, tablets, and desktops.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Zap size={32} className="text-primary" /> Website Speed & Performance Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We optimize page load times, Core Web Vitals, and server performance to reduce bounce rates and improve conversions.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Monitor size={32} className="text-secondary" /> Business & Corporate Website Redesign
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We redesign business websites to reflect professionalism, trust, and brand authority.</p>
              </div>
          </div>

          {/* --- SECTION 5: SEO FOCUS --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
             <div className="flex flex-col md:flex-row gap-12 items-center">
                <div className="flex-1">
                   <h2 className="text-2xl md:text-3xl font-black uppercase mb-6 text-white">SEO-Friendly Redesign That Improves Rankings</h2>
                   <p className="text-gray-300 mb-6 text-lg">A website redesign should never harm SEO. At SoftwareBazar, our SEO-friendly website redesign services in Noida include:</p>
                   <ul className="space-y-4 mb-8">
                      {[
                        "URL structure preservation or optimization", 
                        "Proper redirects (301)", 
                        "Optimized heading structure", 
                        "Improved internal linking",
                        "Mobile-first SEO architecture"
                      ].map((li, i) => (
                         <li key={i} className="flex items-center gap-3 text-gray-400 text-base">
                            <Search size={18} className="text-primary" /> {li}
                         </li>
                      ))}
                   </ul>
                   <p className="text-primary font-bold italic border-l-4 border-primary pl-4">This ensures ranking improvement—not loss after redesign.</p>
                </div>
                <div className="hidden md:block">
                   <BarChart3 size={120} className="text-white/5" />
                </div>
             </div>
          </div>

          {/* --- SECTION 6: AFFORDABILITY & IMPORTANCE --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Affordable Redesigning Services in Noida</h2>
                <p className="text-gray-300 mb-8 text-lg">We offer cost-effective website redesigning services in Delhi NCR without compromising quality. Our flexible pricing models are suitable for:</p>
                <div className="flex flex-wrap gap-4">
                   {["Small businesses", "Growing startups", "Large enterprises"].map((tag, i) => (
                      <span key={i} className="px-5 py-2 bg-black border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest text-secondary">{tag}</span>
                   ))}
                </div>
                <p className="mt-8 text-gray-400 text-sm italic">You get modern design, better SEO, and higher conversions.</p>
             </div>

             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Importance for Business Growth</h2>
                <p className="text-gray-300 mb-8 text-lg">Website redesigning helps you:</p>
                <div className="grid grid-cols-2 gap-4">
                   {[
                     { t: "Improve UX", i: Users }, 
                     { t: "Increase Speed", i: Zap }, 
                     { t: "Boost Rankings", i: Search }, 
                     { t: "Brand Credibility", i: ShieldCheck }, 
                     { t: "Generate Leads", i: BarChart3 },
                     { t: "Global Reach", i: Globe }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-white/5 rounded-xl">
                         <item.i size={20} className="text-primary" />
                         <span className="text-xs font-bold uppercase text-gray-300">{item.t}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">With SoftwareBazar’s website redesigning services in Noida, your website becomes a powerful growth tool.</p>
             </div>
          </div>

          {/* FINAL CTA */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Redesign Your Website with SoftwareBazar Today</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re looking for a reliable website redesigning company in Delhi NCR and Noida, SoftwareBazar is your trusted partner. We deliver modern, fast, and SEO-optimized website redesign solutions that drive results.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Get Started <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default WebsiteRedesigning;