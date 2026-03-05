import React, { useEffect } from "react";
// FIXED: Path adjusted for consistency
import SEO from '../../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  Home, Building2, Key, MapPin, Search, Layout, Smartphone, 
  Instagram, Target, FileText, TrendingUp, Users, ShieldCheck, 
  CheckCircle2, ArrowRight, Zap, Globe, BarChart3, MessageSquare, 
  Share2, PenTool, Briefcase
} from "lucide-react";
import { Link } from "react-router-dom";

const RealEstateServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Best Real Estate Website Design & Digital Marketing Services | SoftwareBazar" 
        description="SoftwareBazar provides the best real estate website design and digital marketing services in Delhi NCR and Noida, helping businesses connect with customers." 
        url="real-estate-website-marketing-services" 
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Poppins']">
        
        {/* --- SECTION 1: HERO --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-24 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }} 
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight"
          >
            Real Estate <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Website & Marketing</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                The real estate industry has rapidly shifted toward digital platforms, where buyers and investors search online before making property decisions. If your real estate business does not have a strong online presence, you may miss valuable opportunities.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                SoftwareBazar provides the best real estate website design and digital marketing services in Delhi NCR and Noida, helping businesses connect with customers searching for real estate services near me, property dealers in Noida, and real estate companies in Delhi NCR. Our solutions are focused on building high-performance websites and driving qualified leads through SEO and marketing strategies.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Get More Property Leads <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                    alt="Real Estate Website Design and Digital Marketing" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <Home size={16} className="text-primary" /> Properties Live
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Leads Generated</span>
                     </div>
                     <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: "96%" }} transition={{ duration: 1.5 }} className="h-full bg-secondary rounded-full" />
                     </div>
                  </div>
               </div>
               <div className="absolute -inset-6 bg-primary/20 blur-3xl -z-10 rounded-full opacity-40 animate-pulse" />
            </motion.div>
          </div>
        </div>

        <hr className="border-white/5 my-12" />

        {/* --- SECTION 2: IMPORTANCE --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Why Real Estate Businesses Need a Professional Website & Marketing
          </h2>
          <div className="space-y-8 text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
            <p>
              Today’s property buyers rely heavily on online platforms to search for homes, commercial spaces, and investment opportunities. A modern real estate website helps showcase property listings, virtual tours, and project details in a professional way.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">With our strategy, you can:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Generate high-quality property leads", i: Users },
                     { t: "Improve search visibility for local services", i: Search },
                     { t: "Showcase projects with professional design", i: Layout },
                     { t: "Build trust through online branding", i: ShieldCheck },
                     { t: "Reach local buyers in Delhi NCR & Noida", i: MapPin },
                     { t: "Convert visitors into property inquiries", i: MessageSquare }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl text-center">
              Our goal is to help you attract serious buyers and convert visitors into property inquiries.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Real Estate Services</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "Custom Website Dev", d: "Visually appealing websites with property listing systems and advanced search filters.", i: Layout },
              { t: "SEO Services", d: "Rank higher for keywords like 'property dealers in Noida' and 'best real estate company near me'.", i: Search },
              { t: "Social Media", d: "Property showcase posts, reels, and branding campaigns on Instagram and Facebook.", i: Instagram },
              { t: "Paid Advertising", d: "Targeted Google Ads and social media campaigns for lead generation.", i: Target },
              { t: "Content Marketing", d: "SEO-optimized project descriptions, location guides, and real estate blogs.", i: FileText }
            ].map((step, i) => (
              <div key={i} className="p-8 bg-[#111] border border-white/10 rounded-3xl group hover:border-primary transition-colors">
                <step.i size={32} className="text-secondary mb-6" />
                <h3 className="text-xl font-bold text-white mb-4 uppercase">{step.t}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION 4: BENEFITS & AUDIENCE --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 rounded-[3rem] border border-white/10">
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-center text-white">Who Can Benefit?</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Real Estate Agents", i: Key },
                { t: "Builders & Developers", i: Building2 },
                { t: "Property Consultants", i: Briefcase },
                { t: "Investment Firms", i: TrendingUp },
                { t: "Real Estate Startups", i: Zap },
                { t: "Rental Companies", i: Home }
              ].map((feat, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl flex gap-4 items-center group hover:bg-black transition-colors">
                  <feat.i className="text-primary shrink-0" size={28} />
                  <span className="text-[12px] font-black uppercase tracking-widest text-gray-300">{feat.t}</span>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-gray-500 font-medium italic uppercase tracking-widest text-xs">
              We ensure your business becomes one of the best real estate service providers in Delhi NCR & Noida.
            </p>
          </div>
        </div>

        {/* --- SECTION 5: WHY CHOOSE US --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-left">
           <div className="grid lg:grid-cols-2 gap-16">
              <div>
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
                    Why Choose SoftwareBazar?
                 </h2>
                 <div className="space-y-4">
                    {[
                      "Professional real estate website development",
                      "Increased leads from local property searches",
                      "Improved Google rankings for services near me",
                      "High-quality property marketing strategies",
                      "Customized digital solutions for builders & agents",
                      "Long-term brand growth and online visibility"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Our Focus</h2>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { t: "Property Listings", i: Home },
                      { t: "Mobile Friendly", i: Smartphone },
                      { t: "Local Search", i: MapPin },
                      { t: "Lead Capture", i: Target },
                      { t: "Fast Loading", i: Zap },
                      { t: "SEO Ready", i: Globe }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-primary/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">Our designs ensure your real estate website stands out in Delhi NCR and Noida.</p>
              </div>
           </div>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white leading-tight">Grow Your Real Estate Brand</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             Whether you need a new real estate website, SEO services, or targeted digital marketing campaigns, our solutions in Delhi NCR help your business attract serious buyers and close more deals.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Start My Digital Transformation <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default RealEstateServices;