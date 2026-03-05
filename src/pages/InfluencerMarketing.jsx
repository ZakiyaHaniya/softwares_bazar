import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Comprehensive icon list verified to prevent ReferenceErrors
import { 
  Users, Target, TrendingUp, Coins, FileText, Activity, 
  CheckCircle2, ArrowRight, Search, Layout, Video, 
  Globe, Sparkles, PenTool, Settings, ShieldCheck, 
  Instagram, Youtube, Linkedin, Facebook, ShoppingCart, 
  Brush, Code, GraduationCap, HeartPulse, Plane, Rocket, Megaphone
} from "lucide-react";
import { Link } from "react-router-dom";

const InfluencerMarketing = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Influencer Marketing Services | Social Media Influencer Campaigns – SoftwareBazar" 
        description="SoftwareBazar offers professional Influencer Marketing Services in Delhi NCR designed to connect your brand with relevant influencers authentically." 
        url="influencer-marketing-services" 
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Poppins']">
        
        {/* --- SECTION 1: HERO (Centered Heading) --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-24">
          
          <div className="mb-24 text-center">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }} 
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight"
            >
              Influencer <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Marketing Services</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
              {/* Left Column: Content */}
              <div>
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Influencer marketing has become one of the most effective ways for businesses to build trust, increase brand awareness, and reach highly engaged audiences. SoftwareBazar offers professional Influencer Marketing Services in Delhi NCR designed to connect your brand with relevant influencers who can promote your products and services authentically.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Our team identifies the right influencers across platforms like Instagram, YouTube, LinkedIn, and Facebook to create impactful marketing campaigns. Whether your goal is brand promotion, product launches, or lead generation, our influencer marketing strategies help you achieve measurable results and improve your online presence.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Start My Campaign <ArrowRight size={18} />
                </Link>
              </div>

              {/* Right Column: Image with Overlay */}
              <motion.div 
                 initial={{ opacity: 0, x: 30 }} 
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="relative"
              >
                 <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                    <img 
                      src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2074&auto=format&fit=crop" 
                      alt="Social Media Influencer Marketing Collaboration" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Sparkles size={16} className="text-primary" /> Active Partnership
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-[10px] text-green-500 font-bold uppercase">Viral Potential</span>
                          </div>
                       </div>
                       <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "93%" }}
                            transition={{ duration: 1.5, delay: 0.5 }}
                            className="h-full bg-secondary rounded-full" 
                          />
                       </div>
                    </div>
                 </div>
                 <div className="absolute -inset-6 bg-primary/20 blur-3xl -z-10 rounded-full opacity-40 animate-pulse" />
              </motion.div>
            </div>
          </div>

          <div className="w-full h-px bg-white/10 mb-20" />

          {/* --- SECTION 2: IMPORTANCE --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Why Influencer Marketing Is Important for Your Business
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              Modern consumers trust recommendations from influencers more than traditional advertisements. Collaborating with trusted creators helps businesses connect with audiences in a natural and engaging way.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest">Key benefits include:</h3>
               <div className="grid md:grid-cols-2 gap-6">
                  {[
                     { t: "Increase brand visibility and credibility", i: ShieldCheck },
                     { t: "Reach targeted audiences through trusted voices", i: Target },
                     { t: "Boost engagement and social media growth", i: TrendingUp },
                     { t: "Generate leads and improve sales opportunities", i: Coins },
                     { t: "Promote products through authentic content", i: Video },
                     { t: "Strengthen brand awareness across digital platforms", i: Globe }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm md:text-base font-medium">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl">
              Our Influencer Marketing Services in Noida help businesses build strong brand recognition through strategic partnerships with creators.
            </p>
          </div>

          {/* --- SECTION 3: STRATEGY --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Influencer Marketing Strategy
          </h2>
          <p className="text-center text-gray-400 mb-16 max-w-4xl mx-auto text-lg">
             SoftwareBazar follows a structured and data-driven approach to deliver successful influencer campaigns.
          </p>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Search size={32} className="text-secondary" /> Influencer Research & Selection
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We identify influencers who align with your brand values, target audience, and industry niche.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-primary" /> Campaign Planning & Strategy
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our team creates customized influencer marketing strategies focused on brand goals and measurable performance.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <PenTool size={32} className="text-secondary" /> Content Collaboration & Creative Direction
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We coordinate with influencers to produce engaging content such as reviews, tutorials, promotional videos, and sponsored posts.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Settings size={32} className="text-primary" /> Campaign Execution & Management
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We manage influencer communication, campaign timelines, and content publishing schedules.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <BarChart3 size={32} className="text-secondary" /> Performance Tracking & Reporting
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Advanced analytics tools help us measure reach, engagement, conversions, and overall campaign success.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Rocket size={32} className="text-primary" /> Optimization & Growth Strategies
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We analyze campaign results and refine strategies to improve performance and maximize ROI.</p>
              </div>
          </div>

          {/* --- SECTION 4: FEATURES --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
             <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white text-center">Features of Our Influencer Marketing Services</h2>
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { t: "Influencer Identification & Outreach", i: Users },
                  { t: "Instagram & YouTube Campaigns", i: Instagram },
                  { t: "LinkedIn & Professional Marketing", i: Linkedin },
                  { t: "Product Promotion Campaigns", i: ShoppingCart },
                  { t: "Brand Awareness & Engagement", i: Activity },
                  { t: "Sponsored Content & Reviews", i: FileText },
                  { t: "Video & Reel Promotions", i: Video },
                  { t: "Campaign Analytics & Reporting", i: BarChart3 },
                  { t: "Audience Targeting & Research", i: Target },
                  { t: "Multi-Platform Management", i: Globe }
                ].map((item, i) => (
                   <div key={i} className="flex flex-col items-center gap-4 p-6 bg-black/40 border border-white/5 rounded-2xl text-center group hover:border-primary/50 transition-colors">
                      <item.i className="text-primary" size={28} />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300">{item.t}</span>
                   </div>
                ))}
             </div>
             <p className="mt-12 text-center text-gray-400 font-medium italic">Our influencer marketing solutions help businesses across Delhi NCR, Noida, and India increase online visibility and customer engagement.</p>
          </div>

          {/* --- SECTION 5: WHY CHOOSE US & INDUSTRIES --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Why Choose SoftwareBazar for Influencers?</h2>
                <div className="space-y-4">
                   {[
                     "Experienced social media marketing professionals",
                     "Access to a wide network of influencers",
                     "Customized campaign strategies for each business",
                     "Focus on authentic brand promotion",
                     "Data-driven performance tracking",
                     "Transparent communication and reporting",
                     "Proven results in brand growth and engagement"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">We help businesses create meaningful partnerships with influencers to achieve long-term brand success.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Industries We Serve</h2>
                <p className="text-gray-300 mb-8 text-lg">Our influencer marketing services are ideal for:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {[
                     { t: "E-commerce & Retail Brands", i: ShoppingCart },
                     { t: "Beauty & Fashion Businesses", i: Brush },
                     { t: "IT & Software Companies", i: Code },
                     { t: "Education & Training", i: GraduationCap },
                     { t: "Healthcare & Wellness", i: HeartPulse },
                     { t: "Travel & Hospitality", i: Plane },
                     { t: "Startups & Service-Based", i: Rocket }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <item.i size={18} className="text-secondary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase">{item.t}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Each campaign is tailored to your business goals and industry audience.</p>
             </div>
          </div>

          {/* --- SECTION 6: BENEFITS --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white text-center">Benefits of Professional Influencer Marketing</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
               {[
                  "Build trust through authentic brand promotion",
                  "Increase social media reach and engagement",
                  "Promote products effectively to niche audiences",
                  "Improve brand recognition and visibility",
                  "Generate targeted traffic and leads",
                  "Strengthen your online marketing strategy"
               ].map((text, i) => (
                  <div key={i} className="p-6 bg-black/40 rounded-2xl border border-white/5 flex gap-4 items-start">
                     <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                     <p className="text-sm font-bold uppercase text-gray-400">{text}</p>
                  </div>
               ))}
            </div>
            <p className="mt-12 text-center text-gray-300 text-lg font-bold italic">Influencer marketing helps businesses create genuine connections with customers and expand their digital presence.</p>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with Influencer Marketing Today</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              Grow your brand through strategic collaborations with SoftwareBazar’s Influencer Marketing Services in Delhi NCR & Noida. Our experts design creative campaigns that help your business reach new audiences and achieve measurable marketing success.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base font-black">
              Start Campaign <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default InfluencerMarketing;