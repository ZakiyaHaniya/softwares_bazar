import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Added 'Target' to imports to resolve ReferenceError
import { 
  Search, TrendingUp, BarChart3, Globe, ShieldCheck, 
  CheckCircle2, ArrowRight, MapPin, Link as LinkIcon, 
  Settings, Layout, Rocket, ShoppingBag, Building2, 
  Users, DollarSign, Award, Zap, FileText, Target
} from "lucide-react";
import { Link } from "react-router-dom";

const SeoServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="SEO Services Company | SoftwareBazar" 
        description="SoftwareBazar provides result-driven SEO services in Delhi NCR and Noida to help businesses increase organic traffic, generate quality leads, and dominate search results." 
        url="seo-services-company" 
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
              SEO Services <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Company</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Ranking on Google isn’t luck—it’s strategy. At SoftwareBazar, we provide result-driven SEO services in Delhi NCR and Noida to help businesses increase organic traffic, generate quality leads, and dominate search results.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Our SEO strategies are ethical, data-driven, and ROI-focused, designed for long-term growth.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Rank Higher <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1572021335469-31706a17aaef?q=80&w=2070&auto=format&fit=crop" 
                      alt="SEO Analytics and Growth" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <TrendingUp size={16} className="text-primary" /> Organic Growth
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-[10px] text-green-500 font-bold uppercase">Climbing</span>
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
            Best SEO Services in Noida for Business Growth
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              As a trusted SEO services company in Noida, SoftwareBazar helps startups, SMEs, and enterprises improve online visibility and conversions through proven SEO techniques.
            </p>
            <p className="font-bold text-white text-xl">
              We don’t chase rankings—we build sustainable digital authority.
            </p>
          </div>

          {/* --- SECTION 3: WHAT IS & WHY CHOOSE --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">What Are SEO Services?</h2>
                <div className="space-y-4">
                   {[
                     { t: "Improving website visibility on Google", i: Search },
                     { t: "Increasing organic traffic", i: Users },
                     { t: "Targeting high-intent keywords", i: Target }, 
                     { t: "Optimizing user experience", i: Zap },
                     { t: "Converting visitors into customers", i: DollarSign }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <item.i size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{item.t}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-sm text-gray-500 italic">Our SEO services in Delhi NCR cover every aspect of modern SEO.</p>
             </div>

             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Why Choose SoftwareBazar?</h2>
                <p className="text-gray-400 mb-8 text-base">We combine technical expertise, content strategy, and analytics. Why businesses trust us:</p>
                <div className="grid grid-cols-1 gap-4">
                   {[
                     "Experienced SEO experts in Noida",
                     "White-hat SEO practices only",
                     "Local & global SEO expertise",
                     "Transparent reporting & tracking",
                     "Conversion-focused SEO strategies",
                     "Long-term ranking stability"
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
            Our SEO Services at SoftwareBazar
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Search size={32} className="text-secondary" /> Website SEO Audit
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">In-depth analysis of your website’s technical health, content, and competitors.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-primary" /> On-Page SEO Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Keyword optimization, meta tags, content structuring, and internal linking.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <LinkIcon size={32} className="text-secondary" /> Off-Page SEO & Link Building
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">High-quality backlinks to boost authority and rankings.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <MapPin size={32} className="text-primary" /> Local SEO Services
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Improve visibility for Delhi NCR & Noida-based searches with Google Maps optimization.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Settings size={32} className="text-secondary" /> Technical SEO
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Speed optimization, mobile usability, schema markup, and crawlability improvements.</p>
              </div>
          </div>

          {/* --- SECTION 5: INDUSTRIES & IMPORTANCE --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">SEO Services for All Industries</h2>
                <p className="text-gray-300 mb-8 text-lg">Each SEO strategy is customized to your industry and competition. We work with:</p>
                <div className="space-y-4">
                   {[
                     { t: "Startups", i: Rocket },
                     { t: "Small & medium businesses", i: Users },
                     { t: "E-commerce websites", i: ShoppingBag },
                     { t: "Corporate companies", i: Building2 },
                     { t: "Service-based businesses", i: FileText }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <item.i size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{item.t}</span>
                      </div>
                   ))}
                </div>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Why SEO Is Important</h2>
                <p className="text-gray-300 mb-8 text-lg">SEO helps your business:</p>
                <div className="grid grid-cols-1 gap-4">
                   {[
                     "Get consistent organic leads", "Reduce paid advertising costs", 
                     "Build brand credibility", "Outrank competitors", 
                     "Achieve long-term growth"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Award size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">With SoftwareBazar, SEO becomes a growth engine—not an expense.</p>
             </div>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Start SEO with SoftwareBazar Today</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              Looking for a professional SEO services company in Noida or Delhi NCR? SoftwareBazar delivers measurable SEO results that matter.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Start Ranking <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default SeoServices;