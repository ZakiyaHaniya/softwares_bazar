import React, { useEffect } from "react";
// FIXED: Updated import path as requested
import SEO from '../../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  BookOpen, Newspaper, Feather, Library, Globe, Search, Layout, 
  Smartphone, Megaphone, Share2, Target, FileText, TrendingUp, 
  Users, ShieldCheck, CheckCircle2, ArrowRight, Zap, BarChart3, 
  PenTool, Laptop, Mail, MessageSquare
} from "lucide-react";
import { Link } from "react-router-dom";

const PublishingServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Best Publishing Website Design & Digital Marketing Services | SoftwareBazar" 
        description="SoftwareBazar provides the best publishing website design and digital marketing services in Delhi NCR and Noida, helping publishing companies build professional platforms." 
        url="publishing-website-marketing-services" 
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
            Publishing <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Website & Marketing</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                The publishing industry has transformed significantly with the rise of digital platforms. Today, readers discover books, magazines, and online publications through search engines, websites, and social media channels. Whether you are a book publisher, magazine publisher, news portal owner, or digital content creator, a strong online presence is essential to attract readers and grow your audience.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                SoftwareBazar provides the best publishing website design and digital marketing services in Delhi NCR and Noida, helping publishing companies build professional platforms, increase online visibility, and reach readers searching for publishing services near me. Our goal is to help you create a modern digital presence that drives engagement and long-term growth.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Grow My Audience <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.pexels.com/photos/256455/pexels-photo-256455.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                    alt="Digital Publishing and Online Books" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <BookOpen size={16} className="text-primary" /> New Release
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Readers Active</span>
                     </div>
                     <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: "95%" }} transition={{ duration: 1.5 }} className="h-full bg-secondary rounded-full" />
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
            Why Publishing Businesses Need Digital Marketing
          </h2>
          <div className="space-y-8 text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
            <p>
              Readers today rely on online platforms to explore new books, articles, and digital content. A well-designed publishing website allows you to showcase your publications, promote authors, and distribute content globally.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Benefits include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Increase online readership and subscriptions", i: Users },
                     { t: "Improve search rankings for company near me", i: Search },
                     { t: "Promote books and digital publications", i: Megaphone },
                     { t: "Build a strong brand identity", i: ShieldCheck },
                     { t: "Reach audiences across Delhi NCR & Noida", i: Globe },
                     { t: "Stay competitive in the media landscape", i: TrendingUp }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
          </div>
        </div>

        {/* --- SECTION 3: WEB DEVELOPMENT SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Publishing Website Services</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "Custom Development", d: "We create professional publishing websites that highlight your publications and provide a seamless user experience.", i: Layout },
              { t: "Showcase Sections", d: "Book and publication showcase sections to attract readers.", i: BookOpen },
              { t: "Author Profiles", d: " dedicated author profiles and portfolio pages.", i: Feather },
              { t: "Subscription Systems", d: "Newsletter integration and blog management systems.", i: Mail },
              { t: "Mobile-Friendly", d: "Responsive design optimized for reading on all devices.", i: Smartphone }
            ].map((step, i) => (
              <div key={i} className="p-8 bg-[#111] border border-white/10 rounded-3xl group hover:border-primary transition-colors">
                <step.i size={32} className="text-secondary mb-6" />
                <h3 className="text-xl font-bold text-white mb-4 uppercase">{step.t}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION 4: DIGITAL MARKETING SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 rounded-[3rem] border border-white/10">
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-center text-white">Digital Marketing for Publishers</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Publishing SEO", d: "Rank for 'book publishing services near me'.", i: Search },
                { t: "Social Media", d: "Author interviews, book launches, and reader engagement.", i: Share2 },
                { t: "Paid Advertising", d: "Targeted Google Ads for book promotions.", i: Target },
                { t: "Content Marketing", d: "SEO-friendly blogs and author storytelling.", i: PenTool },
                { t: "Lead Generation", d: "Increase subscriptions and inquiries.", i: Zap },
                { t: "Local SEO", d: "Target audiences in Delhi NCR & Noida.", i: MessageSquare }
              ].map((feat, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl text-center group hover:bg-black transition-colors">
                  <feat.i className="text-primary mx-auto mb-4" size={28} />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-300 block mb-2">{feat.t}</span>
                  <span className="text-xs text-gray-500">{feat.d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- SECTION 5: BENEFITS & AUDIENCE --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-left">
           <div className="grid lg:grid-cols-2 gap-16">
              <div>
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
                    Who Can Benefit?
                 </h2>
                 <div className="space-y-4">
                    {[
                      "Book Publishing Companies",
                      "Magazine Publishers",
                      "Online News Portals",
                      "Digital Media Platforms",
                      "Self-Publishing Authors",
                      "Educational Content Publishers"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Why Choose Us?</h2>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { t: "Professional Design", i: Layout },
                      { t: "Increased Readership", i: Users },
                      { t: "SEO Optimized", i: Search },
                      { t: "Brand Credibility", i: ShieldCheck },
                      { t: "Custom Solutions", i: Laptop },
                      { t: "Performance Tracking", i: BarChart3 }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-primary/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">Our solutions help your publishing business grow digitally and reach a wider audience.</p>
              </div>
           </div>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white leading-tight">Grow Your Publishing Brand</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             A strong digital presence ensures your publishing brand stays competitive. With SoftwareBazar’s publishing website design and digital marketing services, you can increase visibility and build a loyal readership.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Start My Digital Transformation <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default PublishingServices;