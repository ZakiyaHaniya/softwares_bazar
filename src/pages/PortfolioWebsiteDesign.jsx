import React, { useEffect } from "react";
// FIXED: Updated import path as requested
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  Briefcase, Star, Globe, User, Image, Search, PenTool, 
  Layout, Smartphone, Zap, UserCheck, Palette, Building2, 
  RefreshCw, Camera, Code, Users, ShieldCheck, TrendingUp, 
  Target, CheckCircle2, ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";

const PortfolioWebsiteDesign = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Portfolio Website Design Company | SoftwareBazar" 
        description="SoftwareBazar provides professional portfolio website design services in Delhi NCR and Noida to help professionals and businesses showcase their work with confidence." 
        url="portfolio-website-design" 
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
              Portfolio Website <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Design Company</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Your work deserves the perfect showcase. At SoftwareBazar, we provide portfolio website design services in Delhi NCR and Noida that help professionals, creators, and businesses present their skills, projects, and achievements with confidence.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Our portfolio websites are visually stunning, fast, mobile-friendly, and SEO-optimized—designed to leave a lasting impression.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Build My Portfolio <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=2080&auto=format&fit=crop" 
                      alt="Creative Portfolio Showcase" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                        <div className="flex items-center justify-between mb-3">
                           <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                             <Star size={16} className="text-primary" /> Top Rated Design
                           </div>
                           <div className="flex gap-2">
                             <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                             <div className="w-2.5 h-2.5 rounded-full bg-purple-500" />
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
            Best Portfolio Website Design Services in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              As a trusted portfolio website design company in Noida, SoftwareBazar creates custom portfolios that highlight your expertise, strengthen your personal brand, and attract the right opportunities.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-4">What Is a Portfolio Website?</h3>
               <p className="text-gray-400 mb-6 text-base">
                  A portfolio website is a digital platform to showcase your work, highlight skills, and build professional branding.
               </p>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                     { t: "Showcase projects", i: Image },
                     { t: "Highlight skills", i: Star },
                     { t: "Build branding", i: User },
                     { t: "Attract clients", i: Briefcase }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-2 text-gray-300 text-sm">
                        <item.i size={14} className="text-secondary" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
          </div>

          {/* --- SECTION 3: WHY CHOOSE US --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar for Portfolios?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
              We design portfolios that are creative, strategic, and performance-driven.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              "Creative portfolio website designers in Noida",
              "Fully custom design (no templates)",
              "Mobile-responsive & fast loading",
              "SEO-friendly portfolio structure",
              "Clean UI/UX for better engagement",
              "Easy content update options"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>

          {/* --- SECTION 4: OUR SERVICES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Portfolio Website Design Solutions
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <UserCheck size={32} className="text-secondary" /> Personal Portfolio Website Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Ideal for freelancers, students, and professionals to build a strong online identity.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Palette size={32} className="text-primary" /> Creative & Designer Portfolios
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Perfect for designers, photographers, developers, and artists.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Building2 size={32} className="text-secondary" /> Corporate & Agency Portfolios
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Showcase company projects, case studies, and achievements professionally.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <RefreshCw size={32} className="text-primary" /> Portfolio Website Redesign
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Upgrade outdated portfolios with modern design and better performance.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Search size={32} className="text-secondary" /> SEO-Optimized Portfolio Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed mb-4">We follow SEO best practices to help your portfolio rank better on Google:</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pl-12">
                   {["Optimized page structure", "Fast loading speed", "Mobile-first design", "Clean URLs and metadata", "Search-engine-friendly layouts"].map((li, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                         <div className="w-1.5 h-1.5 bg-primary rounded-full" /> {li}
                      </div>
                   ))}
                </div>
              </div>
          </div>

          {/* --- SECTION 5: AUDIENCE & IMPORTANCE --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">For All Professionals</h2>
                <p className="text-gray-300 mb-8 text-lg">We design portfolio websites for:</p>
                <div className="space-y-4">
                   {[
                     { t: "Designers & developers", i: Code },
                     { t: "Photographers & videographers", i: Camera },
                     { t: "Freelancers & consultants", i: User },
                     { t: "Students & job seekers", i: Users },
                     { t: "Agencies & creative studios", i: PenTool }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <item.i size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{item.t}</span>
                      </div>
                   ))}
                </div>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Why It’s Important</h2>
                <p className="text-gray-300 mb-8 text-lg">A professional portfolio website helps you:</p>
                <div className="space-y-4">
                   {[
                     "Build credibility and trust", "Showcase skills professionally", 
                     "Attract better clients or jobs", "Stand out from competitors", 
                     "Grow your personal brand"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <ShieldCheck size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">With SoftwareBazar, your portfolio speaks for itself.</p>
             </div>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Launch Your Portfolio Website Today</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              Looking for a professional portfolio website design company in Noida or Delhi NCR? SoftwareBazar creates powerful portfolios that make an impact.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Start Building <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default PortfolioWebsiteDesign;