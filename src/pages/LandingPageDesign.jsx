import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
import { 
  MousePointer2, Target, Zap, Search, CheckCircle2, 
  ArrowRight, Rocket, BarChart3, Smartphone, 
  ShieldCheck, Layout, Megaphone, Users, ShoppingBag
} from "lucide-react";
import { Link } from "react-router-dom";

const LandingPageDesign = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Landing Page Design Services | SoftwareBazar" 
        description="SoftwareBazar is a trusted landing page design company in Delhi NCR and Noida, specializing in high-converting, SEO-friendly, and performance-driven designs." 
        url="landing-page-design" 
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
              className="text-3xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight text-center"
            >
              Landing Page <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Design Services</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  A landing page is not just a web page—it’s a conversion machine. Whether your goal is lead generation, sales, app installs, or campaign success, a professionally designed landing page makes all the difference. SoftwareBazar is a trusted landing page design company in Delhi NCR and Noida, specializing in high-converting, SEO-friendly, and performance-driven landing page designs.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  We design landing pages that grab attention, guide users, and convert visitors into customers.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Boost My Conversions <ArrowRight size={18} />
                </Link>
              </div>

              <motion.div 
                 initial={{ opacity: 0, x: 30 }} 
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="relative"
              >
                 <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                    {/* FIXED: Updated Image Source to a working URL */}
                    <img 
                      src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" 
                      alt="High Converting Landing Page Interface" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Target size={16} className="text-primary" /> Conversion Matrix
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

          {/* --- SECTION 2: PROFESSIONAL COMPANY --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Professional Landing Page Design Company in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              At SoftwareBazar, we provide custom landing page design services in Noida for startups, small businesses, enterprises, and digital marketing campaigns. Our landing pages are crafted using UI/UX best practices, marketing psychology, and data-driven design strategies.
            </p>
            <p className="font-bold text-white text-xl">
              As a reliable landing page design agency in Delhi NCR, we focus on one goal—maximum conversions.
            </p>
          </div>

          {/* --- SECTION 3: WHY CHOOSE US --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar for Landing Page Design?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             Landing pages need strategy, speed, and clarity. Here’s why businesses choose SoftwareBazar:
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {[
              "Expert landing page designers in Noida",
              "Conversion-focused UI/UX design",
              "SEO-optimized landing page structure",
              "Mobile-first & responsive layouts",
              "Fast loading & lightweight code",
              "A/B testing-ready designs",
              "Affordable landing page design packages"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-sm font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 font-black uppercase tracking-widest text-sm mb-24">
            We design landing pages that work with your ads, SEO, and marketing funnels.
          </p>

          {/* --- SECTION 4: SERVICE CATEGORIES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Landing Page Design Services
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <MousePointer2 size={32} className="text-secondary" /> Lead Generation Landing Pages
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We design high-converting lead generation landing pages for campaigns, services, and offers—optimized for form submissions and inquiries.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <ShoppingBag size={32} className="text-primary" /> Product & Sales Landing Pages
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our product landing page designs in Noida focus on storytelling, benefits, social proof, and strong CTAs to drive sales.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Rocket size={32} className="text-secondary" /> Startup & Campaign Landing Pages
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Launch your idea fast with startup landing page design services in Delhi NCR, perfect for MVPs, fundraising, and early traction.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Search size={32} className="text-primary" /> SEO-Optimized Landing Pages
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">All landing pages are built with SEO best practices, helping them rank for local and long-tail keywords.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-secondary" /> Custom Landing Page Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We create fully customized landing pages tailored to your brand, audience, and marketing goals.</p>
              </div>
          </div>

          {/* --- SECTION 5: SEO & ADS ALIGNMENT --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">SEO-Friendly Design That Ranks & Converts</h2>
                <p className="text-gray-300 mb-8 text-lg">SEO and conversion go hand in hand. Our SEO-friendly services in Noida include:</p>
                <div className="space-y-4">
                   {[
                     "Clean HTML structure", "Keyword-optimized headings", 
                     "SEO-friendly URLs", "Fast page speed & Core Web Vitals optimization", 
                     "Mobile-first responsive design", "Schema-ready layout"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Search size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">This ensures your landing pages rank on Google and convert traffic effectively.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Built for Ads & Marketing Campaigns</h2>
                <p className="text-gray-300 mb-8 text-lg">Our landing pages are ideal for:</p>
                <div className="space-y-4">
                   {[
                     "Google Ads & PPC campaigns", "Facebook & Instagram Ads", 
                     "Email marketing campaigns", "Local SEO lead funnels"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Megaphone size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">As a landing page design company in Delhi NCR, we align design with your ad goals and audience behavior.</p>
             </div>
          </div>

          {/* --- SECTION 6: AFFORDABILITY & STRATEGY --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white text-center">Affordable Landing Page Design in Noida</h2>
            <p className="text-gray-300 mb-12 text-lg text-center max-w-4xl mx-auto">We offer cost-effective services in Delhi NCR with flexible pricing based on campaign size and goals.</p>
            
            <div className="grid md:grid-cols-2 gap-8 pt-12 border-t border-white/10">
               <div>
                  <h3 className="text-xl font-bold text-white uppercase mb-4">Why Landing Pages Are Crucial</h3>
                  <ul className="space-y-3">
                     {[
                        "Increase lead conversion rates", "Reduce ad spend wastage", 
                        "Improve user engagement", "Build trust & credibility",
                        "Maximize ROI from marketing campaigns"
                     ].map((li, i) => (
                        <li key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                           <Zap size={14} className="text-primary" /> {li}
                        </li>
                     ))}
                  </ul>
               </div>
               <div className="bg-black/40 p-6 rounded-2xl border border-white/5 flex items-center">
                  <p className="text-gray-300 text-base leading-relaxed italic">
                     "With SoftwareBazar’s landing page design services in Noida, every click counts."
                  </p>
               </div>
            </div>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Your High-Converting Landing Page Today</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re searching for a professional landing page design company in Delhi NCR and Noida, SoftwareBazar is your ideal partner. We build fast, SEO-optimized, and conversion-driven landing pages that deliver real results.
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

export default LandingPageDesign;