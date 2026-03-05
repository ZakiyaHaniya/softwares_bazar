import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the data lists is explicitly imported here
import { 
  Users, Activity, TrendingUp, ShieldCheck, Target, Search, 
  CheckCircle2, ArrowRight, Settings, Smartphone, Layout, 
  BarChart3, Globe, MessageSquare, Share2, Clock, Zap, 
  ShoppingCart, Building2, GraduationCap, HeartPulse, 
  Utensils, Rocket, Briefcase, FileText, Megaphone
} from "lucide-react";
import { Link } from "react-router-dom";

const SmoServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="SMO Services | Social Media Optimization Company in Noida – Software Bazar" 
        description="Software Bazar provides professional SMO Services in Noida designed to help businesses increase brand visibility, grow followers, and improve engagement." 
        url="smo-services" 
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
            Social Media <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Optimization (SMO) Services</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Social Media Optimization (SMO) plays a vital role in building a strong online presence and engaging with your target audience. At Software Bazar, we provide professional SMO Services designed to help businesses increase brand visibility, grow followers, and improve audience engagement across social media platforms.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                As a trusted Social Media Optimization Company in Noida, we help businesses optimize their social media profiles, create engaging content strategies, and build strong brand identity through consistent online presence. Our SMO solutions focus on increasing organic reach and strengthening your brand image.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Whether you are a startup, local business, or growing brand, our social media optimization strategies help you build long-term relationships with your audience.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Optimize My Socials <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual (FIXED: High Reliability Unsplash URL) */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=2074&auto=format&fit=crop" 
                    alt="Social Media Optimization and Engagement Strategy" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <Activity size={16} className="text-primary" /> Profile Engagement
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Organic Reach High</span>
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
            Why SMO Is Important for Business Growth
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed text-left">
            <p>
              Social media platforms have become powerful marketing channels where businesses connect directly with customers. SMO ensures your profiles and content are optimized for maximum visibility and engagement.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Key benefits include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Improve brand awareness and online visibility", i: Globe },
                     { t: "Increase followers and audience engagement", i: Users },
                     { t: "Strengthen brand credibility and trust", i: ShieldCheck },
                     { t: "Drive targeted traffic to your website", i: Zap },
                     { t: "Enhance customer interaction and loyalty", i: MessageSquare },
                     { t: "Support overall digital marketing strategy", i: Target }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl text-center">
              Our social media optimization services in India help businesses create a strong and professional social presence.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: STRATEGY --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our SMO Services & Strategy</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "Social Media Profile Optimization", d: "We optimize your business profiles with professional descriptions, keywords, visuals, and branding elements.", i: Layout },
              { t: "Content Strategy & Planning", d: "Our team develops creative and engaging content strategies tailored to your industry and audience preferences.", i: Clock },
              { t: "Audience Engagement Management", d: "We focus on increasing interactions through posts, comments, and community engagement strategies.", i: Users },
              { t: "Hashtag & Keyword Optimization", d: "We use targeted hashtags and keywords to improve content visibility and organic reach.", i: Search },
              { t: "Performance Monitoring & Reporting", d: "We analyze campaign performance, audience behavior, and engagement metrics to continuously improve results.", i: BarChart3 }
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
                { t: "Organic Growth Strategies", i: TrendingUp },
                { t: "Brand Awareness Campaigns", i: Megaphone },
                { t: "Audience Engagement Management", i: Users },
                { t: "Hashtag Research & Optimization", i: Search },
                { t: "Monthly Performance Reports", i: BarChart3 },
                { t: "Multi-Platform Management", i: Smartphone }
              ].map((feat, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl text-center group hover:bg-black transition-colors">
                  <feat.i className="text-primary mx-auto mb-4" size={28} />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">{feat.t}</span>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-gray-500 font-medium italic uppercase tracking-widest text-xs">
              These services help businesses across Delhi NCR, Noida, and India build strong digital brands.
            </p>
          </div>
        </div>

        {/* --- SECTION 5: WHY CHOOSE US & INDUSTRIES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-left">
           <div className="grid lg:grid-cols-2 gap-16">
              <div>
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
                    Why Choose Software Bazar for SMO?
                 </h2>
                 <div className="space-y-4">
                    {[
                      "Experienced Social Media Marketing Team",
                      "Customized Social Media Strategies",
                      "Creative & Brand-Focused Content Planning",
                      "Data-Driven Optimization Techniques",
                      "Transparent Reporting & Analytics",
                      "Affordable SMO Solutions",
                      "Local Market Expertise in Delhi NCR & Noida"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                 </div>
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
                      { t: "Restaurants & Hospitality", i: Utensils },
                      { t: "Startups & Corporate", i: Rocket }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-primary/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">Each social media strategy is customized according to industry and business objectives.</p>
              </div>
           </div>
        </div>

        {/* --- SECTION 6: BENEFITS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
           <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white">Benefits of Professional SMO Services</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {[
                "Increased Social Media Engagement",
                "Strong Brand Presence",
                "Improved Online Reputation",
                "Higher Website Traffic",
                "Consistent Audience Growth",
                "Long-Term Digital Marketing Success"
              ].map((text, i) => (
                <div key={i} className="p-6 bg-black border border-white/5 rounded-2xl flex gap-4 items-center">
                   <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                   <p className="text-sm font-black uppercase text-gray-400">{text}</p>
                </div>
              ))}
           </div>
           <p className="mt-12 text-gray-300 text-lg font-bold italic uppercase tracking-wider">
              Professional SMO services help businesses build strong online communities and improve brand recognition.
           </p>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with SMO Today</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             Partner with Software Bazar, a trusted SMO Company in Delhi NCR & Noida, to grow your social media presence and connect with your audience effectively. Our experts create optimized strategies that improve visibility and engagement.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Launch My SMO Campaign <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default SmoServices;