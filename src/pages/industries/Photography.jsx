import React, { useEffect } from "react";
// FIXED: Path adjusted for consistency
import SEO from '../../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  Camera, Image, Aperture, Video, Search, Instagram, Facebook, 
  Zap, FileText, Mail, MessageSquare, TrendingUp, Users, Target, 
  BarChart3, Globe, ShieldCheck, CheckCircle2, ArrowRight, MapPin, 
  Smartphone, Layout, Briefcase, Star, PenTool
} from "lucide-react";
import { Link } from "react-router-dom";

const PhotographyServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Photography Website Design & Digital Marketing Services in Delhi NCR | SoftwareBazar" 
        description="SoftwareBazar provides professional photography website design and digital marketing services in Delhi NCR and Noida, helping photographers build powerful online portfolios." 
        url="photography-website-digital-marketing" 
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
            Photography <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Website & Marketing</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                In today’s digital world, photographers need more than just a good portfolio — they need a strong online presence that attracts clients, showcases creativity, and converts visitors into bookings. Whether you are a wedding photographer, fashion photographer, product photographer, or a professional photography studio, having a well-designed website and digital marketing strategy is essential for success.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                SoftwareBazar provides professional photography website design and digital marketing services in Delhi NCR and Noida, helping photographers build powerful online portfolios, generate leads, and grow their brand. Our customized solutions are designed to highlight your photography skills while improving your visibility on search engines and social media platforms.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Showcase My Work <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                    alt="Professional Photography Portfolio and Marketing" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <Aperture size={16} className="text-primary" /> Portfolio Live
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Bookings Open</span>
                     </div>
                     <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: "98%" }} transition={{ duration: 1.5 }} className="h-full bg-secondary rounded-full" />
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
            Why Photographers Need a Professional Website
          </h2>
          <div className="space-y-8 text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
            <p>
              Today’s clients search online before hiring a photographer. They compare portfolios, check reviews, and explore pricing before making a decision. Without a professional website and proper SEO, you may miss potential clients who are actively searching for photography services.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">A modern website helps you:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Showcase your portfolio professionally", i: Image },
                     { t: "Increase online bookings and inquiries", i: CalendarCheck => <CheckCircle2 size={20} className="text-secondary shrink-0" /> }, // Direct usage for simplicity or map
                     { t: "Build brand credibility and trust", i: ShieldCheck },
                     { t: "Improve Google search rankings", i: Search },
                     { t: "Reach local clients in Delhi NCR", i: MapPin }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        {/* Using explicit icon rendering for safety */}
                        {item.i === Image ? <Image size={20} className="text-secondary shrink-0" /> : 
                         item.i === ShieldCheck ? <ShieldCheck size={20} className="text-secondary shrink-0" /> :
                         item.i === Search ? <Search size={20} className="text-secondary shrink-0" /> :
                         item.i === MapPin ? <MapPin size={20} className="text-secondary shrink-0" /> :
                         <CheckCircle2 size={20} className="text-secondary shrink-0" />
                        }
                        {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl text-center">
              Our photography marketing solutions ensure your work gets the visibility it deserves.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Photography Services</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "Portfolio Design", d: "We design visually stunning and responsive websites that reflect your creative style with high-quality image galleries.", i: Layout },
              { t: "SEO Services", d: "Strategies to rank higher for keywords like wedding photographer in Delhi NCR and professional portfolio design.", i: Search },
              { t: "Social Media", d: "Engaging campaigns on Instagram and Pinterest showcasing visual posts, reels, and success stories.", i: Instagram },
              { t: "Lead Generation", d: "Targeted Google Ads and social media advertising to generate high-quality leads for bookings.", i: Zap },
              { t: "Content Marketing", d: "Photography blogs, event coverage stories, and portfolio storytelling to build trust and SEO.", i: PenTool }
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
                { t: "Wedding Photographers", i: Camera },
                { t: "Fashion Photographers", i: Star },
                { t: "Product & Commercial", i: Briefcase },
                { t: "Event Studios", i: Users },
                { t: "Freelance Photographers", i: Image },
                { t: "Videographers", i: Video }
              ].map((feat, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl flex gap-4 items-center group hover:bg-black transition-colors">
                  <feat.i className="text-primary shrink-0" size={28} />
                  <span className="text-[12px] font-black uppercase tracking-widest text-gray-300">{feat.t}</span>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-gray-500 font-medium italic uppercase tracking-widest text-xs">
              Our goal is to help photographers grow their business with professional digital solutions.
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
                      "Customized website design for photographers",
                      "SEO-focused digital marketing strategies",
                      "Improved online visibility in Delhi NCR & Noida",
                      "Increased leads and client bookings",
                      "Modern responsive website designs",
                      "Creative branding solutions"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Marketing Strategies</h2>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { t: "SEO Optimization", i: Search },
                      { t: "Visual Posts", i: Image },
                      { t: "Google Ads", i: Target },
                      { t: "Client Stories", i: MessageSquare },
                      { t: "Local SEO", i: MapPin },
                      { t: "Portfolio Blogs", i: FileText }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-primary/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">With proper SEO, your photography business can attract organic traffic and more client inquiries.</p>
              </div>
           </div>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white leading-tight">Grow Your Photography Brand</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             Our photography marketing solutions ensure your work gets the visibility it deserves. Whether you want more wedding bookings or commercial photography clients, our campaigns help reach the right audience.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Start My Digital Journey <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default PhotographyServices;