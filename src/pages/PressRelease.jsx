import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  Newspaper, Megaphone, PenTool, Search, Share2, Target, 
  ShieldCheck, Activity, CheckCircle2, ArrowRight, Rocket, 
  ShoppingCart, Building2, HeartPulse, GraduationCap, Briefcase, 
  Globe, FileText, BarChart3, Zap, Layers, Users, Star, 
  MapPin, TrendingUp 
} from "lucide-react";
import { Link } from "react-router-dom";

const PressReleaseServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Defined variables to prevent ReferenceErrors
  const heartPulseIcon = HeartPulse;

  return (
    <>
      <SEO 
        title="Press Release Distribution Services | PR & Media Release Company in Noida – Software Bazar" 
        description="Software Bazar provides professional Press Release Services in Delhi NCR designed to help businesses promote announcements and improve brand credibility." 
        url="press-release-distribution-services" 
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Poppins']">
        
        {/* --- SECTION 1: HERO (Centered Heading) --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-24 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }} 
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight"
          >
            Press Release <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Distribution Services</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Press releases are one of the most powerful tools for building brand authority, increasing online visibility, and sharing important business updates with the media and your audience. At Software Bazar, we provide professional Press Release Services in Delhi NCR designed to help businesses promote announcements, product launches, company news, and industry achievements effectively.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                As a trusted Press Release Company in Noida, we focus on creating SEO-friendly and newsworthy press releases that capture attention, improve brand credibility, and increase your digital presence. Our goal is to help businesses reach wider audiences through strategic PR content and targeted media distribution.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Whether you are a startup, corporate company, or growing brand, our press release solutions help you communicate professionally and build trust in your market.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Distribute My Story <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual (FIXED: High Reliability Unsplash URL) */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2074&auto=format&fit=crop" 
                    alt="Digital PR and Media Strategy" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <Newspaper size={16} className="text-primary" /> Media Coverage
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Live Distribution</span>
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

        {/* --- SECTION 2: IMPORTANCE --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Why Press Releases Are Important for Business Growth
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              Press releases help businesses communicate important updates while strengthening their online presence and brand authority.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Key benefits include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Increase brand awareness and credibility", i: ShieldCheck },
                     { t: "Improve online visibility and search presence", i: Search },
                     { t: "Share company news and achievements", i: Megaphone },
                     { t: "Build trust with customers and stakeholders", i: Users },
                     { t: "Generate media attention and backlinks", i: Globe },
                     { t: "Strengthen digital marketing strategies", i: Zap }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl text-center">
              Our SEO press release services in India ensure your announcements reach the right audience effectively.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Press Release Services</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "Press Release Writing", d: "We create professional, engaging, and SEO-optimized press releases tailored to your business announcements.", i: PenTool },
              { t: "Content Development", d: "Our team focuses on storytelling and structured content that appeals to both readers and media platforms.", i: Layers },
              { t: "Distribution Strategy", d: "We help distribute your press releases through online platforms and digital channels to maximize reach.", i: Share2 },
              { t: "SEO Optimization", d: "We include targeted keywords, optimized headings, and structured formatting to improve visibility.", i: Search },
              { t: "Audience Targeting", d: "We ensure your releases reach relevant industries, local markets in Delhi NCR & Noida, and broader audiences.", i: Target }
            ].map((step, i) => (
              <div key={i} className="p-8 bg-[#111] border border-white/10 rounded-3xl group hover:border-primary transition-colors">
                <step.i size={32} className="text-secondary mb-6" />
                <h3 className="text-xl font-bold text-white mb-4 uppercase">{step.t}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION 4: FEATURES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 rounded-[3rem] border border-white/10">
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-center text-white">Features of Our PR Services</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { t: "Professional PR Writing", i: FileText },
                { t: "SEO-Friendly Content", i: Search },
                { t: "Media Distribution Support", i: Megaphone },
                { t: "Brand Story Development", i: Star },
                { t: "Industry-Specific Messaging", i: Briefcase },
                { t: "Online Visibility Optimization", i: Globe },
                { t: "Performance Tracking", i: BarChart3 },
                { t: "Local & National Targeting", i: MapPin } 
              ].map((feat, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl text-center group hover:bg-black transition-colors">
                  <feat.i className="text-primary mx-auto mb-4" size={28} />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">{feat.t}</span>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-gray-500 font-medium italic uppercase tracking-widest text-xs">
              Our press release strategies help businesses strengthen their online reputation and digital presence.
            </p>
          </div>
        </div>

        {/* --- SECTION 5: WHY CHOOSE US --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
            Why Choose Software Bazar for PR Services?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Experienced Digital PR Specialists",
              "Customized Content & Distribution Strategies",
              "SEO-Optimized Press Releases",
              "Strong Brand Messaging & Storytelling",
              "Transparent Communication & Reporting",
              "Affordable PR Solutions for Businesses",
              "Expertise in Delhi NCR & Noida Markets"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                 <CheckCircle2 size={20} className="text-primary shrink-0" />
                 <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-12 text-center text-secondary font-black uppercase tracking-widest text-xl">
             We help businesses build strong brand authority through effective PR campaigns.
          </p>
        </div>

        {/* --- SECTION 6: INDUSTRIES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
           <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
              <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Industries We Serve</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                 {[
                   { t: "Startups & Tech", i: Rocket },
                   { t: "E-commerce & Retail", i: ShoppingCart },
                   { t: "Corporate", i: Building2 },
                   { t: "Health & Education", i: heartPulseIcon }, 
                   { t: "Real Estate", i: Building2 },
                   { t: "Digital Agencies", i: Briefcase },
                   { t: "Local Business", i: Globe }
                 ].map((item, i) => (
                    <div key={i} className="flex flex-col items-center gap-3 text-gray-300 text-[10px] font-black uppercase text-center p-4 bg-white/5 rounded-2xl">
                       <item.i size={20} className="text-secondary" />
                       <span>{item.t}</span>
                    </div>
                 ))}
              </div>
              <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">Each press release strategy is customized based on industry needs and marketing goals.</p>
           </div>
        </div>

        {/* --- SECTION 7: BENEFITS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
           <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white">Benefits of Professional PR Marketing</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {[
                "Enhanced Brand Visibility",
                "Increased Media Exposure",
                "Improved Search Engine Rankings",
                "Stronger Online Reputation",
                "Better Audience Engagement",
                "Long-Term Brand Credibility"
              ].map((text, i) => (
                <div key={i} className="p-6 bg-black border border-white/5 rounded-2xl flex gap-4 items-center">
                   <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                   <p className="text-sm font-black uppercase text-gray-400 leading-tight">{text}</p>
                </div>
              ))}
           </div>
           <p className="mt-12 text-gray-300 text-lg font-bold italic uppercase tracking-wider">
              Professional press releases help businesses maintain a strong digital presence and industry authority.
           </p>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started Today</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             Partner with Software Bazar, a trusted Press Release Company in Noida, to promote your business updates professionally and effectively. From writing to distribution, our PR experts ensure your brand message reaches the right audience.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Publish My Story <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default PressReleaseServices;