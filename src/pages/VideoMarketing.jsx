import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon causing a ReferenceError is explicitly imported here
import { 
  Users, Activity, TrendingUp, ShieldCheck, Target, Search, 
  CheckCircle2, ArrowRight, Settings, Smartphone, Layout, 
  BarChart3, Globe, MessageSquare, Clock, Zap, 
  ShoppingCart, Building2, GraduationCap, HeartPulse, 
  Utensils, Rocket, Briefcase, FileText, Layers, Instagram,
  Linkedin, Facebook, PenTool, Hash, Megaphone, Youtube, 
  Video, UserPlus, MapPin, PlayCircle, Share2 
} from "lucide-react";
import { Link } from "react-router-dom";

const VideoMarketing = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Professional Video Marketing Services | Video Marketing Company in Noida – SoftwareBazar" 
        description="SoftwareBazar provide result-driven video marketing services in Delhi NCR to help businesses promote their products and brand through high-quality visual content." 
        url="video-marketing-services" 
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
            Video <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Marketing Services</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Video marketing has become one of the most effective ways to connect with customers, increase engagement, and drive conversions. At SoftwareBazar, we provide result-driven video marketing services in Delhi NCR to help businesses promote their products, services, and brand through high-quality visual content.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Our expert team creates strategic video marketing campaigns designed to improve brand awareness, generate leads, and boost online visibility across platforms like YouTube, Instagram, Facebook, LinkedIn, and websites. Whether you are a startup, ecommerce business, or corporate brand, our video marketing solutions help you reach the right audience with impactful storytelling.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Action My Video Strategy <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual (FIXED: Reliable Pexels URL) */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.pexels.com/photos/2510428/pexels-photo-2510428.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                    alt="Professional Video Marketing Production" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <PlayCircle size={16} className="text-primary" /> Broadcast Active
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Live Encoding</span>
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
            Why Video Marketing Is Important for Business Growth
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed text-left">
            <p>
              Video content attracts more attention, builds trust faster, and communicates complex ideas easily. Businesses using professional video marketing strategies often experience higher engagement and improved conversion rates.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Benefits include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Higher customer engagement and retention", i: Users },
                     { t: "Increased website traffic and conversions", i: TrendingUp },
                     { t: "Improved search engine rankings", i: Search },
                     { t: "Stronger brand storytelling and awareness", i: MessageSquare },
                     { t: "Better performance on social platforms", i: Share2 },
                     { t: "Increased ROI from digital campaigns", i: BarChart3 }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl text-center">
              Video marketing allows your business to present products and services in a visually appealing and easy-to-understand format.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Video Marketing Services</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "Promotional Video", d: "We create engaging promotional videos to highlight your brand, products, and services across multiple digital platforms.", i: Megaphone },
              { t: "Social Media Video", d: "Our team designs optimized content for Instagram Reels, Facebook Ads, LinkedIn, and short-form videos.", i: Instagram },
              { t: "YouTube Marketing", d: "We develop strategies to improve visibility, engagement, and subscriber growth on YouTube channels.", i: Youtube },
              { t: "Product & Service Videos", d: "Showcase offerings with professional demonstrations and explainer videos that increase customer trust.", i: Video },
              { t: "Corporate & Brand Videos", d: "Build credibility with professional brand introduction videos, company profiles, and storytelling content.", i: FileText }
            ].map((step, i) => (
              <div key={i} className="p-8 bg-[#111] border border-white/10 rounded-3xl group hover:border-primary transition-colors">
                <step.i size={32} className="text-secondary mb-6" />
                <h3 className="text-xl font-bold text-white mb-4 uppercase">{step.t}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION 4: PROCESS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
           <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white text-center tracking-tighter">Our Marketing Process</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { t: "Strategy Planning", d: "Understand business goals and target audience.", i: Target },
                { t: "Content Ideation", d: "Develop creative video concepts.", i: Zap },
                { t: "Script & Storyboard", d: "Plan engaging storytelling and messaging.", i: PenTool },
                { t: "Production Support", d: "Assist with content creation and editing.", i: Video },
                { t: "SEO Optimization", d: "Optimize titles, descriptions, and keywords.", i: Search },
                { t: "Publish & Promotion", d: "Distribute across marketing channels.", i: Share2 },
                { t: "Performance Tracking", d: "Monitor engagement, traffic, and conversions.", i: BarChart3 }
              ].map((step, i) => (
                <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-2xl flex flex-col gap-3 group hover:bg-white/10 transition-colors">
                   <step.i size={24} className="text-primary" />
                   <h4 className="text-sm font-black uppercase text-white tracking-widest">{step.t}</h4>
                   <p className="text-xs text-gray-400 leading-relaxed">{step.d}</p>
                </div>
              ))}
           </div>
        </div>

        {/* --- SECTION 5: WHY CHOOSE US & INDUSTRIES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-left">
           <div className="grid lg:grid-cols-2 gap-16">
              <div>
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
                    Why Choose SoftwareBazar?
                 </h2>
                 <div className="space-y-4">
                    {[
                      "Experienced digital marketing and content experts",
                      "SEO-friendly video marketing strategies",
                      "Platform-specific optimization",
                      "Audience-targeted campaigns",
                      "Affordable video marketing services in India",
                      "Transparent performance reporting"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                 </div>
                 <p className="mt-8 text-primary font-black uppercase tracking-widest text-lg italic">
                    Our focus is on creating videos that deliver measurable marketing results.
                 </p>
              </div>
              <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Industries We Serve</h2>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { t: "Ecommerce Businesses", i: ShoppingCart },
                      { t: "Real Estate Companies", i: Building2 },
                      { t: "Education & Coaching", i: GraduationCap },
                      { t: "Healthcare & Wellness", i: HeartPulse },
                      { t: "IT & Software Companies", i: Briefcase },
                      { t: "Local Business & Startups", i: Rocket }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-primary/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase tracking-wider">
                    Each video marketing strategy is customized based on industry trends and audience behavior.
                 </p>
              </div>
           </div>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white leading-tight">Boost Your Digital Presence Today</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             Video marketing is a powerful way to increase brand visibility, improve audience engagement, and drive business growth. With SoftwareBazar’s expert video marketing services, your business can communicate effectively and attract more customers through high-quality visual content.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Start My Video Campaign <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default VideoMarketing;