import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported
import { 
  Youtube, Video, Target, TrendingUp, BarChart3, Search, 
  CheckCircle2, ArrowRight, Settings, ShieldCheck, 
  PlayCircle, Smartphone, History, MapPin, 
  Activity, PieChart, Zap, Globe, Briefcase, Rocket, Layout, 
  Eye, MousePointer2, Sparkles, MessageSquare, Megaphone, Users
} from "lucide-react";
import { Link } from "react-router-dom";

const YouTubeAdvertising = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="YouTube Advertising Services | YouTube Ads Agency in Noida – Software Bazar" 
        description="Software Bazar offers performance-driven YouTube Advertising Services in Delhi NCR and Noida designed to increase brand awareness, generate leads, and boost conversions." 
        url="youtube-advertising-services" 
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
            YouTube <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400">Advertising Services</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-6 leading-relaxed text-base md:text-lg font-bold">
                Video marketing has become one of the most powerful ways to connect with audiences online. With billions of active users, YouTube provides a massive opportunity for businesses to promote their products and services through engaging video ads.
              </p>
              <p className="text-gray-400 mb-6 leading-relaxed text-base md:text-lg font-bold">
                At Software Bazar, we offer performance-driven YouTube Advertising Services in Delhi NCR and Noida designed to increase brand awareness, generate leads, and boost conversions. Our expert team develops customized video advertising strategies that target the right audience based on demographics, interests, behavior, and search intent.
              </p>
              <p className="text-gray-400 mb-6 leading-relaxed text-base md:text-lg font-bold">
                Whether you are a startup, local business, e-commerce brand, or established company, our YouTube Ads Agency in Noida ensures your campaigns deliver measurable growth and strong ROI. We don’t just run ads — we create strategic campaigns that attract attention, engage viewers, and convert them into customers.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-red-600 hover:text-white transition-all text-sm font-bold uppercase tracking-widest">
                Boost My Video Presence <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual (Fixed Image Loading) */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=2074&auto=format&fit=crop" 
                    alt="YouTube Video Analytics and Marketing" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <Youtube size={16} className="text-red-600" /> Viral Reach
                        </div>
                        <span className="text-[10px] text-red-500 font-bold uppercase tracking-widest animate-pulse">Ads Playing</span>
                     </div>
                     <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: "97%" }} transition={{ duration: 1.5 }} className="h-full bg-red-500 rounded-full" />
                     </div>
                  </div>
               </div>
               <div className="absolute -inset-6 bg-red-600/20 blur-3xl -z-10 rounded-full opacity-40 animate-pulse" />
            </motion.div>
          </div>
        </div>

        {/* --- SECTION 2: WHY CHOOSE US --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <div className="bg-[#111] p-10 rounded-[3rem] border border-white/10">
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-white border-l-8 border-red-600 pl-6">
              Why Choose Software Bazar for YouTube?
            </h2>
            <p className="text-gray-400 mb-10 text-lg">
              As an experienced YouTube marketing company in Delhi NCR, we understand how to create video campaigns that stand out in a competitive digital environment. Our approach focuses on data-driven advertising combined with creative storytelling.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { t: "Advanced Audience Targeting", i: Target },
                { t: "High-Converting Video Ad Strategies", i: Zap },
                { t: "ROI-Focused Campaign Management", i: TrendingUp },
                { t: "Performance Tracking & Reporting", i: BarChart3 },
                { t: "Continuous Optimization", i: Settings },
                { t: "Local Market Expertise in Delhi NCR & Noida", i: MapPin }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-black/40 border border-white/5 rounded-2xl">
                  <item.i size={24} className="text-red-500 shrink-0" />
                  <span className="text-gray-300 font-bold text-sm uppercase tracking-wide">{item.t}</span>
                </div>
              ))}
            </div>
            <p className="mt-12 text-center text-white font-black uppercase tracking-widest text-xl">
              We help businesses increase visibility, build trust, and drive real business results through professional video advertising.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: PROCESS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-16 text-center text-red-500">Our YouTube Advertising Process</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6">
            {[
              { n: "01", t: "Research", d: "Understanding your brand, goals, industry, and audience.", i: Search },
              { n: "02", t: "Strategy", d: "Customized plans based on objectives like brand awareness or lead generation.", i: Layout },
              { n: "03", t: "Setup", d: "Optimized campaigns using location targeting, keywords, and user interests.", i: Settings },
              { n: "04", t: "Creative", d: "Guiding video structure and messaging to ensure ads capture attention.", i: PlayCircle },
              { n: "05", t: "Improvement", d: "Continuously monitoring, adjusting bids, and optimizing results.", i: Activity }
            ].map((step, i) => (
              <div key={i} className="p-8 bg-[#111] border border-white/10 rounded-3xl relative group overflow-hidden">
                <span className="text-6xl font-black text-white/5 absolute -right-2 -top-2 group-hover:text-red-600/20 transition-colors">{step.n}</span>
                <step.i size={32} className="text-red-500 mb-6" />
                <h3 className="text-xl font-bold text-white mb-4 uppercase">{step.t}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION 4: TYPES OF ADS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <div className="bg-gradient-to-br from-zinc-900 to-black p-12 rounded-[3rem] border border-white/10">
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-center">Types of YouTube Ads We Manage</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { t: "Skippable In-Stream Ads", d: "Video ads after which users can skip.", i: PlayCircle },
                { t: "Non-Skippable Ads", d: "For high-impact brand messaging.", i: ShieldCheck },
                { t: "YouTube Shorts Ads", d: "Targeting mobile-first audiences.", i: Smartphone },
                { t: "Video Discovery Ads", d: "Appearing in search results.", i: Search },
                { t: "Bumper Ads", d: "Quick 6-second promotions.", i: Zap },
                { t: "Remarketing Video", d: "Re-engaging interested users.", i: History },
                { t: "Local Video Ads", d: "For nearby business customers.", i: MapPin }
              ].map((service, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl flex gap-4">
                  <div className="p-3 bg-red-600/10 rounded-xl h-fit"><service.i size={24} className="text-red-500" /></div>
                  <div>
                    <h4 className="text-white font-bold uppercase mb-1 text-sm">{service.t}</h4>
                    <p className="text-gray-400 text-xs leading-tight">{service.d}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-gray-500 font-medium italic">Our video advertising services in India help businesses connect at every stage of the customer journey.</p>
          </div>
        </div>

        {/* --- SECTION 5: BENEFITS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
           <h2 className="text-2xl md:text-3xl font-black uppercase mb-10 text-white text-center">Benefits of YouTube Advertising</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "Reach a large and highly targeted audience",
                "Increase brand awareness and recognition",
                "Drive high-quality website traffic",
                "Generate more leads and conversions",
                "Improve engagement through video content",
                "Retarget interested customers"
              ].map((benefit, i) => (
                <div key={i} className="flex gap-4 p-6 bg-[#111] border border-white/5 rounded-2xl">
                   <CheckCircle2 className="text-red-500 shrink-0" size={24} />
                   <span className="text-gray-300 font-bold text-sm uppercase tracking-wide">{benefit}</span>
                </div>
              ))}
           </div>
           <p className="mt-12 text-center text-gray-400 max-w-3xl mx-auto italic">
              Our YouTube advertising services in Delhi NCR are designed to help businesses grow faster with scalable video marketing solutions.
           </p>
        </div>

        {/* --- SECTION 6: LOCAL & DATA-DRIVEN --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
           <div className="grid lg:grid-cols-2 gap-12 text-left">
              <div className="bg-[#111] p-10 rounded-[3rem] border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-6 text-red-500">Local YouTube Advertising</h2>
                 <p className="text-gray-400 leading-relaxed mb-6">
                    For businesses targeting local customers, YouTube advertising offers powerful geo-targeting options. Our team creates campaigns specifically designed for audiences searching for services in Delhi NCR, Noida, and surrounding areas.
                 </p>
                 <p className="text-gray-400 leading-relaxed">
                    We combine local SEO insights with advanced targeting to reach people most likely to convert. This makes Software Bazar a trusted YouTube promotion provider in Noida.
                 </p>
              </div>
              <div className="bg-red-600/5 p-10 rounded-[3rem] border border-red-600/20">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-6 text-white">Data-Driven Strategies</h2>
                 <p className="text-gray-400 leading-relaxed mb-6">
                    Successful advertising requires analysis and improvement. Our team monitors metrics such as view rates, engagement, CTR, and conversions.
                 </p>
                 <p className="text-gray-400 leading-relaxed font-bold">
                    We use this data to refine campaigns and enhance performance. As a reliable YouTube advertising company in India, we deliver results that support long-term growth.
                 </p>
              </div>
           </div>
        </div>

        {/* --- SECTION 7: IMPORTANCE --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-2xl md:text-4xl font-black uppercase mb-8">Importance for Digital Marketing</h2>
          <p className="text-gray-400 text-lg max-w-4xl mx-auto leading-relaxed">
            Consumers today prefer watching videos before making purchase decisions. YouTube allows brands to showcase products, share stories, and build trust in a highly engaging format. Software Bazar’s professional services help brands stay ahead in the competitive digital landscape.
          </p>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-red-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(220,38,38,0.2)]">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Partner with YouTube Ads Experts</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed uppercase tracking-widest font-bold">
             Trusted YouTube Ads Agency in Delhi NCR & Noida
          </p>
          <p className="text-gray-500 mb-10 text-base max-w-3xl mx-auto">
             Whether your objective is brand awareness, lead generation, or increased sales, our expert team ensures your ads generate meaningful results.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-red-600 text-white font-black uppercase tracking-widest rounded-full hover:bg-white hover:text-black transition-all shadow-[0_0_40px_rgba(220,38,38,0.3)] text-sm md:text-base">
            Start Advertising <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default YouTubeAdvertising;