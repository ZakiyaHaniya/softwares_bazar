import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  Mic, Headphones, Radio, Cast, Music, Speaker, Search, Share2, 
  Target, BarChart3, Globe, ShieldCheck, TrendingUp, MessageSquare, 
  CheckCircle2, ArrowRight, ShoppingCart, Building2, GraduationCap, 
  HeartPulse, Briefcase, Rocket, Zap, UserPlus, FileText, Layers,
  Layout, Settings, Users 
} from "lucide-react";
import { Link } from "react-router-dom";

const PodcastMarketing = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Podcast Marketing | Podcast Promotion Company in Noida – Software Bazar" 
        description="Software Bazar offers professional Podcast Marketing Services in Delhi NCR designed to help brands promote their podcasts and increase listener engagement." 
        url="podcast-marketing-services" 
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
            Podcast <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Marketing Services</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Podcast marketing is an emerging digital strategy that helps businesses connect with audiences through engaging audio content and brand storytelling. At Software Bazar, we offer professional Podcast Marketing Services in Delhi NCR designed to help brands promote their podcasts, increase listener engagement, and strengthen brand authority.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                As a trusted Podcast Promotion Company in Noida, we help businesses create and execute podcast marketing strategies that improve visibility, grow subscribers, and reach targeted audiences. Our team focuses on promoting your podcasts across digital platforms while ensuring consistent brand messaging.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Whether you are launching a new podcast or promoting existing episodes, our podcast marketing solutions help you reach the right listeners and build long-term engagement.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Start Promoting <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual (Fixed Image Source: Pexels) */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.pexels.com/photos/6954162/pexels-photo-6954162.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                    alt="Podcast Marketing and Audio Recording Studio" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <Mic size={16} className="text-primary" /> On Air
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
            Why Podcast Marketing Is Important for Business Growth
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed text-left">
            <p>
              Podcasts allow businesses to share valuable insights, industry knowledge, and brand stories in an engaging and personal format. A strong podcast marketing strategy helps increase audience reach and brand trust.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Key benefits include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Increase brand awareness through audio content", i: Headphones },
                     { t: "Build strong audience relationships", i: UserPlus },
                     { t: "Establish authority in your industry", i: ShieldCheck },
                     { t: "Reach niche and targeted listeners", i: Target },
                     { t: "Improve content marketing reach", i: Share2 },
                     { t: "Strengthen overall digital marketing strategy", i: TrendingUp }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl text-center">
              Our podcast marketing services in India help businesses expand their content reach beyond traditional digital platforms.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Podcast Marketing Services</h2>
          
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "Promotion Strategy", d: "We create customized marketing plans to promote podcast episodes and improve audience reach.", i: Cast },
              { t: "SEO & Optimization", d: "Our team optimizes podcast titles, descriptions, and keywords to improve discoverability on search engines.", i: Search },
              { t: "Social Promotion", d: "We promote your podcast episodes through social media, blogs, and digital channels to increase engagement.", i: Share2 },
              { t: "Audience Growth", d: "We help identify target listeners and develop strategies to attract and retain subscribers.", i: Users }, 
              { t: "Analytics", d: "We monitor downloads, engagement, and listener behavior to continuously optimize marketing campaigns.", i: BarChart3 }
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
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-center text-white">Features of Our Services</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { t: "Podcast Branding & Promotion", i: Mic },
                { t: "SEO Optimization for Listings", i: Search },
                { t: "Content Distribution Strategy", i: Layers },
                { t: "Audience Growth Campaigns", i: TrendingUp },
                { t: "Social Media Promotion", i: Share2 },
                { t: "Performance Monitoring", i: BarChart3 },
                { t: "Digital Audio Strategies", i: Radio },
                { t: "Multi-Platform Support", i: Globe }
              ].map((feat, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl text-center group hover:bg-black transition-colors">
                  <feat.i className="text-primary mx-auto mb-4" size={28} />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">{feat.t}</span>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-gray-500 font-medium italic uppercase tracking-widest text-xs">
              These services help businesses across Delhi NCR, Noida, and India grow their podcast reach.
            </p>
          </div>
        </div>

        {/* --- SECTION 5: WHY CHOOSE US & INDUSTRIES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-left">
           <div className="grid lg:grid-cols-2 gap-16">
              <div>
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
                    Why Choose Software Bazar for Podcasts?
                 </h2>
                 <div className="space-y-4">
                    {[
                      "Experienced Digital Marketing Professionals",
                      "Customized Podcast Promotion Strategies",
                      "Data-Driven Audience Targeting",
                      "Creative Content Promotion Techniques",
                      "Transparent Reporting & Performance Analysis",
                      "Affordable Podcast Marketing Solutions",
                      "Expertise in Delhi NCR & Noida Markets"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                 </div>
                 <p className="mt-8 text-primary font-black uppercase tracking-widest text-lg italic">
                    We help businesses turn podcasts into powerful branding and marketing tools.
                 </p>
              </div>
              <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Industries We Serve</h2>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { t: "Business & Entrepreneurship", i: Briefcase },
                      { t: "IT & Software Companies", i: Building2 },
                      { t: "Education & Training", i: GraduationCap },
                      { t: "Healthcare & Wellness", i: HeartPulse },
                      { t: "Digital Marketing Agencies", i: BarChart3 },
                      { t: "Coaches & Personal Brands", i: UserPlus },
                      { t: "Startups & Corporate", i: Rocket }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-primary/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">Each podcast marketing strategy is customized according to industry and audience needs.</p>
              </div>
           </div>
        </div>

        {/* --- SECTION 6: BENEFITS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
           <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white">Benefits of Professional Services</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {[
                "Increased Podcast Downloads & Subscribers",
                "Strong Brand Authority",
                "Higher Audience Engagement",
                "Improved Content Reach",
                "Enhanced Digital Presence",
                "Long-Term Audience Loyalty"
              ].map((text, i) => (
                <div key={i} className="p-6 bg-black border border-white/5 rounded-2xl flex gap-4 items-center">
                   <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                   <p className="text-sm font-black uppercase text-gray-400">{text}</p>
                </div>
              ))}
           </div>
           <p className="mt-12 text-gray-300 text-lg font-bold italic uppercase tracking-wider">
              Professional podcast marketing helps businesses build strong connections with listeners.
           </p>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with Podcast Marketing Today</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             Partner with Software Bazar, a trusted Podcast Promotion Company in Delhi NCR & Noida, to promote your podcasts effectively and reach new audiences. From strategy to promotion, our experts help your brand grow through powerful audio marketing solutions.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Launch My Podcast Strategy <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default PodcastMarketing;