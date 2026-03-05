import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the data lists is explicitly imported here
import { 
  Facebook, Target, TrendingUp, BarChart3, Search, 
  CheckCircle2, ArrowRight, Settings, MousePointer2, Layout, 
  Zap, Users, Smartphone, Activity, FileText, Layers, 
  PieChart, ShoppingCart, Building2, GraduationCap, HeartPulse, 
  Utensils, Rocket, Briefcase, Instagram, Globe,
  UserPlus, RefreshCw, DollarSign // Added missing imports to prevent ReferenceErrors
} from "lucide-react";
import { Link } from "react-router-dom";

const FacebookAds = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Facebook Ads Services | Facebook Advertising Company in Noida – Software Bazar" 
        description="Software Bazar provides result-driven Facebook Ads Services in Delhi designed to help businesses promote products to the right audience at the right time." 
        url="facebook-ads-services" 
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
            Facebook Ads <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1877F2] to-[#00C6FF]">Services in Noida</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Facebook advertising is one of the most effective ways to reach targeted audiences, generate leads, and increase online sales. At Software Bazar, we provide result-driven Facebook Ads Services in Delhi designed to help businesses promote their products and services to the right audience at the right time.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                As a trusted Facebook Advertising Company in Noida, we create highly targeted ad campaigns based on audience demographics, interests, behaviors, and business goals. Our strategies focus on maximizing return on investment while ensuring strong engagement and conversions.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Whether you want to increase brand awareness, drive website traffic, or generate qualified leads, our Facebook advertising solutions are customized to deliver measurable results.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-[#1877F2] hover:text-white transition-all text-sm font-bold uppercase tracking-widest">
                Start My Ad Campaign <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual (FIXED: High Reliability Unsplash URL) */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.unsplash.com/photo-1562577309-4932fdd64cd1?q=80&w=2074&auto=format&fit=crop" 
                    alt="Facebook Advertising Campaign Management" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <Facebook size={16} className="text-[#1877F2]" /> Ad Manager Active
                        </div>
                        <span className="text-[10px] text-[#00C6FF] font-bold uppercase tracking-widest animate-pulse">ROI Tracking</span>
                     </div>
                     <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: "92%" }} transition={{ duration: 1.5 }} className="h-full bg-[#1877F2] rounded-full" />
                     </div>
                  </div>
               </div>
               <div className="absolute -inset-6 bg-[#1877F2]/20 blur-3xl -z-10 rounded-full opacity-40 animate-pulse" />
            </motion.div>
          </div>
        </div>

        <hr className="border-white/5 my-12" />

        {/* --- SECTION 2: IMPORTANCE --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-[#1877F2] pl-6 text-left">
            Why Facebook Advertising Is Important for Business Growth
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed text-left">
            <p>
              Facebook has billions of active users, making it one of the most powerful digital advertising platforms. With advanced targeting options and detailed analytics, businesses can reach highly relevant audiences.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Key benefits include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Targeted audience reach based on demographics", i: Users },
                     { t: "Increased brand awareness and online visibility", i: Globe },
                     { t: "Effective lead generation campaigns", i: Target },
                     { t: "Higher website traffic and conversions", i: TrendingUp },
                     { t: "Flexible advertising budgets", i: Zap },
                     { t: "Detailed performance tracking and analytics", i: BarChart3 }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-[#1877F2] shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl text-center">
              Our Facebook Ads management services in India help businesses grow faster through strategic paid advertising.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Facebook Ads Services</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "Campaign Strategy & Planning", d: "We analyze your business goals, target audience, and competitors to create customized advertising strategies.", i: Target },
              { t: "Ad Creation & Design", d: "Our team designs engaging ad creatives including images, videos, and compelling ad copy to attract users.", i: Layout },
              { t: "Audience Targeting & Optimization", d: "We use location, interests, age, and behavior to reach potential customers in Delhi NCR and beyond.", i: Search },
              { t: "Lead Generation Campaigns", d: "We create high-converting lead generation campaigns that help businesses capture customer information.", i: UserPlus },
              { t: "Performance Monitoring & Reporting", d: "We continuously track performance, optimize budgets, and provide detailed reports for transparency.", i: BarChart3 }
            ].map((step, i) => (
              <div key={i} className="p-8 bg-[#111] border border-white/10 rounded-3xl group hover:border-[#1877F2] transition-colors">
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
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-center text-white">Features of Our Advertising Services</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { t: "Facebook & Instagram Ads", i: Instagram },
                { t: "Audience Research", i: Search },
                { t: "Creative Ad Design", i: Layout },
                { t: "Conversion Tracking", i: Activity },
                { t: "A/B Testing & Optimization", i: Zap },
                { t: "Remarketing Campaigns", i: RefreshCw },
                { t: "Budget & Bid Management", i: DollarSign },
                { t: "Detailed Performance Reports", i: FileText }
              ].map((feat, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl text-center group hover:bg-black transition-colors">
                  <feat.i className="text-primary mx-auto mb-4" size={28} />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">{feat.t}</span>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-gray-500 font-medium italic uppercase tracking-widest text-xs">
              These services help businesses across Delhi NCR, Noida, and India achieve better marketing results.
            </p>
          </div>
        </div>

        {/* --- SECTION 5: WHY CHOOSE US & INDUSTRIES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-left">
           <div className="grid lg:grid-cols-2 gap-16">
              <div>
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
                    Why Choose Software Bazar for Facebook Ads?
                 </h2>
                 <div className="space-y-4">
                    {[
                      "Experienced Social Media Advertising Experts",
                      "Customized Campaign Strategies",
                      "Data-Driven Performance Optimization",
                      "Transparent Reporting & Insights",
                      "Affordable Advertising Solutions",
                      "Expertise in Local Markets – Delhi NCR & Noida",
                      "Focus on Lead Generation & ROI"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                 </div>
                 <p className="mt-8 text-primary font-black uppercase tracking-widest text-lg italic">
                    We help businesses drive real engagement and measurable business growth.
                 </p>
              </div>
              <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Industries We Serve</h2>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { t: "E-commerce & Retail", i: ShoppingCart },
                      { t: "Real Estate Businesses", i: Building2 },
                      { t: "Education & Coaching", i: GraduationCap },
                      { t: "Healthcare & Clinics", i: HeartPulse },
                      { t: "IT & Software Companies", i: Briefcase },
                      { t: "Restaurants & Hotels", i: Utensils },
                      { t: "Startups & Corporate", i: Rocket }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-[#1877F2]/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">Each campaign is tailored to industry requirements and marketing goals.</p>
              </div>
           </div>
        </div>

        {/* --- SECTION 6: BENEFITS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
           <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white">Benefits of Professional Services</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {[
                "Increased Lead Generation",
                "Higher Website Traffic",
                "Better Audience Engagement",
                "Improved Conversion Rates",
                "Strong Brand Awareness",
                "Measurable Marketing Results"
              ].map((text, i) => (
                <div key={i} className="p-6 bg-black border border-white/5 rounded-2xl flex gap-4 items-center">
                   <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                   <p className="text-sm font-black uppercase text-gray-400 leading-tight">{text}</p>
                </div>
              ))}
           </div>
           <p className="mt-12 text-gray-300 text-lg font-bold italic uppercase tracking-wider">
              Professional Facebook advertising helps businesses achieve faster growth.
           </p>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(24,119,242,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started Today</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             Partner with Software Bazar, a trusted Facebook Advertising Company in Delhi NCR & Noida, to launch powerful and high-performing advertising campaigns. From strategy to execution, our experts manage every aspect of your advertising journey.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-[#1877F2] text-white font-black uppercase tracking-widest rounded-full hover:bg-white hover:text-black transition-all shadow-[0_0_40px_rgba(24,119,242,0.3)] text-sm md:text-base">
            Start Conversion Campaign <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default FacebookAds;