import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Comprehensive import list to prevent ReferenceErrors
import { 
  UserCheck, Target, ShieldCheck, Layers, Search, CheckCircle2, 
  ArrowRight, Rocket, FileText, Printer, Globe, BarChart3, 
  Zap, Monitor, Smartphone, Briefcase
} from "lucide-react";
import { Link } from "react-router-dom";

const BusinessProfileDesign = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Professional Business Profile Design Services | SoftwareBazar" 
        description="SoftwareBazar is a trusted business profile design company in Delhi NCR and Noida, delivering visually appealing and brand-focused business profiles." 
        url="business-profile-design" 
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
              className="text-2xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight text-center"
            >
              Professional Business Profile <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Design Services</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Your business profile is often the first impression your brand makes—whether it’s shared with clients, investors, partners, or listed on online platforms. A poorly designed profile can reduce trust, while a professionally crafted one builds credibility, authority, and confidence. SoftwareBazar is a trusted business profile design company in Delhi NCR and Noida, delivering visually appealing, brand-focused, and conversion-ready business profiles.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  We design business profiles that tell your story, highlight your strengths, and position your brand professionally across digital and print platforms.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Create My Profile <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop" 
                      alt="Professional Corporate Brand Design" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Briefcase size={16} className="text-primary" /> Brand Identity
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
                            whileInView={{ width: "93%" }}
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

          {/* --- SECTION 2: EXPERT COMPANY --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Expert Business Profile Design Company in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              At SoftwareBazar, we offer custom business profile design services in Noida for startups, SMEs, corporates, and service providers. Our designs are not just visually attractive—they are strategically structured to communicate value, trust, and professionalism.
            </p>
            <p className="font-bold text-white text-xl">
              As a reliable business profile design agency in Delhi NCR, we combine content structure, branding, and modern design to create profiles that work.
            </p>
          </div>

          {/* --- SECTION 3: WHY CHOOSE US --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar for Business Profile Design?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             A business profile needs clarity, branding, and consistency. Here’s why businesses choose SoftwareBazar:
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {[
              "Experienced business profile designers in Noida",
              "Fully customized & brand-aligned designs",
              "Professional layout & visual hierarchy",
              "SEO-optimized digital business profiles",
              "Print-ready & digital-ready formats",
              "Fast turnaround & affordable pricing",
              "Support for updates & revisions"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-sm font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 font-black uppercase tracking-widest text-sm mb-24">
            We design profiles that look premium and communicate impact.
          </p>

          {/* --- SECTION 4: SERVICE CATEGORIES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Business Profile Design Services
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <FileText size={32} className="text-secondary" /> Company Profile Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We create professional company profile designs in Noida that showcase your services, achievements, team, and brand story clearly and effectively.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <ShieldCheck size={32} className="text-primary" /> Corporate & Business Profile Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our corporate business profile design services in Delhi NCR are ideal for presentations, tenders, and official communications.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Rocket size={32} className="text-secondary" /> Startup Business Profile Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We design startup business profiles that help new businesses attract investors, clients, and partners with confidence.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Monitor size={32} className="text-primary" /> Digital Business Profile Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We create SEO-friendly digital business profiles suitable for websites, PDFs, and online platforms.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Printer size={32} className="text-secondary" /> Print-Ready Business Profile Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our profiles are optimized for high-quality printing, ensuring professional presentation in meetings and events.</p>
              </div>
          </div>

          {/* --- SECTION 5: SEO & TRUST --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">SEO-Optimized for Online Visibility</h2>
                <p className="text-gray-300 mb-8 text-lg">Your digital business profile should be discoverable online. Our SEO-friendly services in Noida include:</p>
                <div className="space-y-4">
                   {[
                     "Keyword-optimized headings", "Structured content layout", 
                     "Search-engine friendly formatting", "Brand-consistent visuals", 
                     "Mobile-friendly digital profiles"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Search size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">This helps your profile perform well on websites, Google Business listings, and online directories.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Designed for Trust & Conversions</h2>
                <p className="text-gray-300 mb-8 text-lg">Our business profiles are created to:</p>
                <div className="space-y-4">
                   {[
                     "Build brand credibility", "Communicate expertise", 
                     "Highlight unique selling points", "Improve client trust",
                     "Support sales & marketing efforts"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Target size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">As a business profile design company in Delhi NCR, we align design with your business goals.</p>
             </div>
          </div>

          {/* --- SECTION 6: AFFORDABILITY & IMPORTANCE --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white text-center">Affordable Business Profile Design in Noida</h2>
            <p className="text-gray-300 mb-12 text-lg text-center max-w-4xl mx-auto">We offer cost-effective services in Delhi NCR without compromising quality for Startups, SMEs, and Corporates.</p>
            
            <div className="grid md:grid-cols-2 gap-8 pt-12 border-t border-white/10">
               <div>
                  <h3 className="text-xl font-bold text-white uppercase mb-4">Why Professional Design Matters</h3>
                  <ul className="space-y-3">
                     {[
                        "Create strong first impressions", "Increase brand trust", 
                        "Support sales & partnerships", "Improve marketing effectiveness",
                        "Stand out from competitors"
                     ].map((li, i) => (
                        <li key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                           <Zap size={14} className="text-primary" /> {li}
                        </li>
                     ))}
                  </ul>
               </div>
               <div className="bg-black/40 p-6 rounded-2xl border border-white/5 flex items-center">
                  <p className="text-gray-300 text-base leading-relaxed italic">
                     "With SoftwareBazar’s business profile design services in Noida, your brand speaks with clarity and confidence."
                  </p>
               </div>
            </div>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Your Business Profile Designed by SoftwareBazar</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re looking for a professional business profile design company in Delhi NCR and Noida, SoftwareBazar is your ideal creative partner. We design modern, SEO-friendly, and high-impact business profiles that elevate your brand image.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Launch My Profile <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default BusinessProfileDesign;