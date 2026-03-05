import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  Users, Activity, TrendingUp, ShieldCheck, Target, Search, 
  CheckCircle2, ArrowRight, Settings, Smartphone, Layout, 
  BarChart3, Globe, MessageSquare, Share2, Clock, Zap, 
  ShoppingCart, Building2, GraduationCap, HeartPulse, 
  Utensils, Rocket, Briefcase, FileText, Layers, Instagram,
  Linkedin, Facebook, PenTool, Hash, Megaphone
} from "lucide-react";
import { Link } from "react-router-dom";

const SocialMediaManagement = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Social Media Management Services | Social Media Marketing Company in Noida – Software Bazar" 
        description="Software Bazar provides professional Social Media Management Services in Delhi NCR to help businesses maintain a strong and consistent online presence." 
        url="social-media-management-services" 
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
            Social Media <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Management Services</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                In today’s digital world, social media plays a major role in building brand awareness, connecting with customers, and promoting products or services. At Software Bazar, we provide professional Social Media Management Services in Delhi NCR designed to help businesses maintain a strong and consistent online presence.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                As a trusted Social Media Marketing Company in Noida, we manage your social media accounts, create engaging content, and develop strategies that increase audience interaction and brand visibility. Our goal is to help businesses build meaningful relationships with customers while improving online reputation and engagement.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Whether you are a startup, local business, or growing company, our social media management solutions help you stay active, professional, and competitive online.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Grow My Presence <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual (FIXED: High Reliability Unsplash URL) */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2026&auto=format&fit=crop" 
                    alt="Social Media Management Dashboard and Strategy" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <Share2 size={16} className="text-primary" /> Multi-Platform Sync
                        </div>
                        <div className="flex gap-2">
                            <Facebook size={14} className="text-blue-500" />
                            <Instagram size={14} className="text-pink-500" />
                            <Linkedin size={14} className="text-blue-700" />
                        </div>
                     </div>
                     <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: "94%" }} transition={{ duration: 1.5 }} className="h-full bg-secondary rounded-full" />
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
            Why Social Media Management Is Important for Business Growth
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed text-left">
            <p>
              Effective social media management ensures your brand remains active and visible in front of your target audience. Regular posting, creative content, and audience engagement help businesses maintain strong digital communication.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Key benefits include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Increased brand awareness and recognition", i: Globe },
                     { t: "Consistent online presence", i: Clock },
                     { t: "Higher audience engagement", i: Activity },
                     { t: "Improved customer communication", i: MessageSquare },
                     { t: "Strong brand identity and credibility", i: ShieldCheck },
                     { t: "Support for overall digital marketing strategies", i: TrendingUp }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl text-center">
              Our social media management services in India help businesses grow their online communities and improve brand trust.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: STRATEGY --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Social Media Management Services</h2>
          
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "Strategy Development", d: "We create customized marketing strategies based on your business goals, target audience, and industry trends.", i: Target },
              { t: "Content & Scheduling", d: "Our team designs creative posts, captions, and visuals that match your brand identity and attract engagement.", i: Clock },
              { t: "Account Management", d: "We manage daily posting, updates, and account activities across Facebook, Instagram, LinkedIn, and more.", i: Smartphone },
              { t: "Community Management", d: "We interact with followers, respond to comments, and help build strong relationships with your audience.", i: Users },
              { t: "Monitoring & Reporting", d: "We track engagement metrics, growth performance, and results to continuously improve strategies.", i: BarChart3 }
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
                { t: "Profile Setup & Optimization", i: Layout },
                { t: "Content Planning & Scheduling", i: Clock },
                { t: "Graphic & Caption Development", i: PenTool },
                { t: "Interaction & Management", i: MessageSquare },
                { t: "Hashtag & Trend Research", i: Hash },
                { t: "Brand Awareness Campaigns", i: Zap },
                { t: "Monthly Performance Reports", i: BarChart3 },
                { t: "Multi-Platform Management", i: Share2 }
              ].map((feat, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl text-center group hover:bg-black transition-colors">
                  <feat.i className="text-primary mx-auto mb-4" size={28} />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">{feat.t}</span>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-gray-500 font-medium italic uppercase tracking-widest text-xs">
              These services help businesses across Delhi NCR, Noida, and India maintain strong digital presence.
            </p>
          </div>
        </div>

        {/* --- SECTION 5: WHY CHOOSE US & INDUSTRIES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-left">
           <div className="grid lg:grid-cols-2 gap-16">
              <div>
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
                    Why Choose Software Bazar for SMM?
                 </h2>
                 <div className="space-y-4">
                    {[
                      "Experienced Social Media Marketing Experts",
                      "Customized Social Media Strategies",
                      "Creative & Brand-Focused Content",
                      "Data-Driven Marketing Approach",
                      "Transparent Reporting & Performance Tracking",
                      "Affordable Social Media Marketing Solutions",
                      "Local Market Expertise in Delhi NCR & Noida"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                 </div>
                 <p className="mt-8 text-primary font-black uppercase tracking-widest text-lg italic">
                    We help businesses manage their social media professionally while focusing on growth and engagement.
                 </p>
              </div>
              <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Industries We Serve</h2>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { t: "E-commerce & Retail", i: ShoppingCart },
                      { t: "IT & Software", i: Briefcase },
                      { t: "Education & Coaching", i: GraduationCap },
                      { t: "Healthcare & Clinics", i: HeartPulse },
                      { t: "Real Estate Companies", i: Building2 },
                      { t: "Hospitality & Restaurants", i: Utensils },
                      { t: "Startups & Corporate", i: Rocket }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-primary/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">Each strategy is customized according to industry and business goals.</p>
              </div>
           </div>
        </div>

        {/* --- SECTION 6: BENEFITS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
           <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white">Benefits of Professional SMM</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {[
                "Strong Brand Visibility",
                "Consistent Audience Engagement",
                "Improved Online Reputation",
                "Increased Website Traffic",
                "Higher Customer Trust",
                "Long-Term Digital Growth"
              ].map((text, i) => (
                <div key={i} className="p-6 bg-black border border-white/5 rounded-2xl flex gap-4 items-center">
                   <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                   <p className="text-sm font-black uppercase text-gray-400">{text}</p>
                </div>
              ))}
           </div>
           <p className="mt-12 text-gray-300 text-lg font-bold italic uppercase tracking-wider">
              Professional social media management helps businesses stay competitive and relevant.
           </p>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with SMM Today</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             Partner with Software Bazar, a trusted Social Media Marketing Company in Delhi NCR & Noida, to manage and grow your social media presence effectively. From strategy to execution, our team ensures your brand remains active and engaging.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Launch My Profile Growth <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default SocialMediaManagement;