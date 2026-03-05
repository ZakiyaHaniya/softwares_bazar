import React, { useEffect } from "react";
// FIXED: Updated import path as requested
import SEO from '../../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  Music, Film, Video, Gamepad2, Tv, Mic, Ticket, Search, Instagram, 
  Youtube, Megaphone, PenTool, Layout, Smartphone, Globe, TrendingUp, 
  Users, CheckCircle2, ArrowRight, Zap, BarChart3, ShieldCheck, 
  Target, Share2, Camera, PlayCircle, Clapperboard, Calendar
} from "lucide-react";
import { Link } from "react-router-dom";

const EntertainmentServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Entertainment Industry Website Design & Digital Marketing Services | SoftwareBazar" 
        description="SoftwareBazar provides professional entertainment website design and digital marketing services in Delhi NCR and Noida, helping entertainment brands increase visibility." 
        url="entertainment-website-marketing-services" 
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
            Entertainment <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Website & Marketing</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                The entertainment industry is highly competitive and constantly evolving. From event companies and production houses to influencers, music artists, OTT creators, gaming brands, and media agencies — everyone needs a powerful online presence to stay relevant. Audiences today discover entertainment services through Google searches, social media platforms, and online video content.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                SoftwareBazar provides professional entertainment website design and digital marketing services in Delhi NCR and Noida, helping entertainment brands increase visibility, engage audiences, and grow their fan base. Our strategies combine creative design, SEO optimization, and performance marketing to ensure your entertainment business reaches the right audience at the right time.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Promote My Brand <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                    alt="Entertainment Industry Digital Marketing" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <Music size={16} className="text-primary" /> Live Event
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Streaming Now</span>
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
            Why Digital Marketing is Important for the Entertainment Industry
          </h2>
          <div className="space-y-8 text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
            <p>
              In today’s digital world, people search online for events, shows, artists, and entertainment services. Without a professional website and proper digital strategy, your brand may struggle to reach its target audience.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Benefits include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Promote events, shows, and entertainment services", i: Ticket },
                     { t: "Increase audience engagement and followers", i: Users },
                     { t: "Generate leads for bookings and collaborations", i: Target },
                     { t: "Build brand recognition and trust", i: ShieldCheck },
                     { t: "Improve search rankings for entertainment keywords", i: Search },
                     { t: "Grow online influence and audience reach", i: TrendingUp }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
          </div>
        </div>

        {/* --- SECTION 3: SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Entertainment Services</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "Custom Website Dev", d: "Visually appealing websites with video integration, artist portfolios, and ticket booking.", i: Layout },
              { t: "SEO Services", d: "Rank higher for keywords like 'entertainment services near me' and 'event company in Noida'.", i: Search },
              { t: "Social Media", d: "Engaging content like reels, videos, and influencer branding to capture audience attention.", i: Instagram },
              { t: "Paid Advertising", d: "Google Ads, YouTube video ads, and display campaigns for event promotion and ticket sales.", i: Zap },
              { t: "Content & Branding", d: "Creative blogs, event descriptions, and artist storytelling to attract new audiences.", i: PenTool }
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
                { t: "Event Management", i: Calendar },
                { t: "Music Artists & Bands", i: Music },
                { t: "Production Houses", i: Clapperboard },
                { t: "Influencers", i: Camera },
                { t: "Gaming Companies", i: Gamepad2 },
                { t: "OTT & Streaming", i: Tv }
              ].map((feat, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl flex gap-4 items-center group hover:bg-black transition-colors">
                  <feat.i className="text-primary shrink-0" size={28} />
                  <span className="text-[12px] font-black uppercase tracking-widest text-gray-300">{feat.t}</span>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-gray-500 font-medium italic uppercase tracking-widest text-xs">
              Our strategies combine creative design, SEO optimization, and performance marketing.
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
                      "Creative entertainment website design",
                      "Improved online visibility in Delhi NCR & Noida",
                      "Increased event bookings and audience engagement",
                      "SEO-friendly digital marketing strategies",
                      "Customized solutions for media and entertainment brands",
                      "Strong social media growth and brand awareness"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Marketing Channels</h2>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { t: "Google Ads", i: Search },
                      { t: "YouTube Video Ads", i: Youtube },
                      { t: "Instagram Reels", i: Instagram },
                      { t: "Display Ads", i: Layout },
                      { t: "Influencer Branding", i: Users },
                      { t: "Event Promotion", i: Megaphone }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-primary/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">These campaigns help increase followers, engagement, and brand awareness.</p>
              </div>
           </div>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white leading-tight">Grow Your Entertainment Business</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             Whether you run an event company, production house, or media agency, a powerful online presence is essential. With SoftwareBazar’s entertainment website design and digital marketing services, you can increase visibility and grow your fan base.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Start My Marketing Campaign <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default EntertainmentServices;