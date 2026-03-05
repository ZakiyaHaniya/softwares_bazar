import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Comprehensive icon list verified to prevent ReferenceErrors
import { 
  BookOpen, ShieldCheck, Building2, Landmark, Settings, 
  Search, Smartphone, Zap, Compass, TrendingUp, 
  CheckCircle2, ArrowRight, Layout, Globe, Users, 
  FileText, Monitor
} from "lucide-react";
import { Link } from "react-router-dom";

const InformativeWebsiteDesign = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Informative Website Design Services | SoftwareBazar" 
        description="SoftwareBazar provides professional informative website design services in Delhi NCR and Noida designed to communicate clearly, professionally, and effectively." 
        url="informative-website-design" 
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
              Informative Website <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Design Services</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  An informative website is the backbone of credibility, education, and trust in the digital world. SoftwareBazar provides professional informative website design services in Delhi NCR and Noida that help businesses, organizations, and institutions communicate clearly, professionally, and effectively.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  We design clean, structured, user-friendly informative websites that present your content in a way users and search engines both love.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Build Credibility <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop" 
                      alt="Structured Informative Website Layout" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <BookOpen size={16} className="text-primary" /> Knowledge Base
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                          </div>
                       </div>
                       <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "94%" }}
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

          {/* --- SECTION 2: TRUSTED COMPANY --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Trusted Informative Website Design Company in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              SoftwareBazar is a reliable informative website design company in Noida, helping brands transform complex information into engaging, easy-to-understand digital experiences. Our designs focus on clarity, navigation, readability, and SEO performance.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-4">What Is an Informative Website?</h3>
               <p className="text-gray-400 mb-6 text-base">
                  An informative website is designed to educate, guide, and inform users rather than directly sell. With our informative website design services in Delhi NCR, your content becomes accessible, structured, and impactful.
               </p>
               <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                     "Corporate profiles", "Educational platforms", "Government & NGO",
                     "Service-based businesses", "Knowledge portals", "Blogs"
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-2 text-gray-300 text-sm">
                        <CheckCircle2 size={14} className="text-secondary" /> {item}
                     </div>
                  ))}
               </div>
            </div>
          </div>

          {/* --- SECTION 3: WHY CHOOSE US --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar for Informative Design?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             We combine content structure, UX design, and SEO best practices to create high-performing informative websites.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              "Expert informative website designers in Noida",
              "Clean and professional UI/UX layouts",
              "SEO-optimized content structure",
              "Mobile-friendly & responsive design",
              "Fast loading & easy navigation",
              "Affordable informative website design packages"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>

          {/* --- SECTION 4: OUR SERVICES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Informative Website Design Services
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-secondary" /> Custom Informative Website Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We build custom informative websites tailored to your industry, content type, and audience expectations.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Smartphone size={32} className="text-primary" /> Responsive Informative Website Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our informative websites adapt perfectly to mobiles, tablets, and desktops for a seamless reading experience.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Building2 size={32} className="text-secondary" /> Corporate & Business Informative Websites
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Ideal for organizations that need a professional online presence to showcase company information, services, policies, and achievements.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Search size={32} className="text-primary" /> SEO-Friendly Informative Website Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed mb-4">We follow strong on-page SEO practices:</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pl-12">
                   {["Logical content hierarchy", "Proper heading structure", "SEO-friendly URLs", "Optimized images", "Internal linking structure"].map((li, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                         <div className="w-1.5 h-1.5 bg-secondary rounded-full" /> {li}
                      </div>
                   ))}
                </div>
              </div>
          </div>

          {/* --- SECTION 5: AUDIENCE & BENEFITS --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">For Businesses & Institutions</h2>
                <p className="text-gray-300 mb-8 text-lg">As a leading informative website design company in Delhi NCR, we work with:</p>
                <div className="space-y-4">
                   {[
                     { t: "Startups & SMEs", i: Users },
                     { t: "Educational institutes", i: BookOpen },
                     { t: "NGOs & social organizations", i: Landmark },
                     { t: "Healthcare & service providers", i: ShieldCheck },
                     { t: "Corporate enterprises", i: Building2 }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <item.i size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{item.t}</span>
                      </div>
                   ))}
                </div>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Benefits of an Informative Website</h2>
                <div className="space-y-4">
                   {[
                     { t: "Clear presentation of information", i: FileText },
                     { t: "Better search engine visibility", i: Search },
                     { t: "Mobile-friendly reading experience", i: Smartphone },
                     { t: "Easy navigation & structured content", i: Compass },
                     { t: "Professional brand image", i: Globe }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <item.i size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{item.t}</span>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          {/* --- SECTION 6: SEO IMPORTANCE --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white text-center">Why Design Is Important for SEO</h2>
            <p className="text-gray-300 mb-12 text-lg text-center max-w-4xl mx-auto">Search engines prefer websites that provide valuable content, clear structure, and good user experience.</p>
            
            <div className="flex justify-center">
                <div className="flex flex-col items-center gap-4 p-8 bg-black/40 border border-white/5 rounded-2xl text-center max-w-2xl">
                   <TrendingUp size={48} className="text-primary" />
                   <p className="text-xl font-bold text-white uppercase tracking-widest">Authority & Rankings</p>
                   <p className="text-gray-400 text-sm">"With SoftwareBazar’s informative website design services in Noida, your website gains better rankings, longer user engagement, and higher trust."</p>
                </div>
            </div>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with SoftwareBazar</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re looking for a professional informative website design company in Delhi NCR and Noida, SoftwareBazar is here to help.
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

export default InformativeWebsiteDesign;