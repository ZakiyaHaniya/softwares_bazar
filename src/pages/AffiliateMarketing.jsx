import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported
import { 
  Users, Target, TrendingUp, BarChart3, Search, 
  CheckCircle2, ArrowRight, Settings, ShieldCheck, 
  Globe, FileText, Activity, Handshake, DollarSign, 
  Eye, Megaphone, ShoppingBag, MapPin, PieChart, 
  Zap, UserPlus, Layout, Share2
} from "lucide-react";
import { Link } from "react-router-dom";

const AffiliateMarketing = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Affiliate Marketing Services | Affiliate Marketing Agency in Noida – Software Bazar" 
        description="Software Bazar provides professional Affiliate Marketing Services in Delhi NCR designed to help brands connect with high-quality affiliates, influencers, and publishers." 
        url="affiliate-marketing-services" 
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
            Affiliate <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Marketing Services</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Affiliate marketing is one of the most powerful performance-driven digital marketing strategies for businesses looking to increase sales, generate leads, and expand their reach without heavy upfront advertising costs. At Software Bazar, we provide professional Affiliate Marketing Services in Delhi NCR designed to help brands connect with high-quality affiliates, influencers, and publishers who promote their products and services.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Our goal is simple — to help your business grow through strategic partnerships and measurable performance marketing campaigns. As a trusted Affiliate Marketing Agency in Noida, we focus on building scalable programs that deliver consistent traffic, conversions, and revenue growth.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Whether you run an e-commerce store, a SaaS company, or a service-based business, our affiliate marketing strategies are tailored to your specific goals and industry.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Build My Network <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2069&auto=format&fit=crop" 
                    alt="Affiliate Marketing Partnership Handshake" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <Handshake size={16} className="text-primary" /> Strategic Partners
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Active Network</span>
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

        {/* --- SECTION 2: WHY CHOOSE US --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <div className="bg-[#111] p-10 rounded-[3rem] border border-white/10">
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
              Why Choose Software Bazar for Affiliate Marketing?
            </h2>
            <p className="text-gray-400 mb-10 text-lg">
              As an experienced affiliate marketing company in Delhi NCR, we understand how to create campaigns that maximize performance and minimize risk. Our team focuses on developing strong affiliate networks that generate high-quality leads and sales.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { t: "Performance-Based Marketing Approach", i: TrendingUp },
                { t: "Affiliate Recruitment & Partner Management", i: UserPlus },
                { t: "Strategic Campaign Planning", i: Target },
                { t: "Transparent Tracking & Reporting", i: FileText },
                { t: "ROI-Focused Optimization", i: Settings },
                { t: "Local & Global Affiliate Network Support", i: Globe }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-black/40 border border-white/5 rounded-2xl">
                  <item.i size={24} className="text-primary shrink-0" />
                  <span className="text-gray-300 font-bold text-sm uppercase tracking-wide">{item.t}</span>
                </div>
              ))}
            </div>
            <p className="mt-12 text-center text-white font-black uppercase tracking-widest text-xl">
              We help businesses establish strong partnerships that drive real results while maintaining brand consistency and credibility.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: PROCESS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-16 text-center text-primary">Our Affiliate Marketing Process</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6">
            {[
              { n: "01", t: "Analysis", d: "We begin by understanding your business model, target audience, products, and goals. Based on this analysis, we create a customized strategy.", i: Search },
              { n: "02", t: "Setup", d: "Our team designs and launches structured affiliate programs with clear commission models, promotional guidelines, and performance tracking systems.", i: Layout },
              { n: "03", t: "Recruitment", d: "We connect your brand with relevant bloggers, influencers, publishers, and digital marketers who promote your products through trusted platforms.", i: Share2 },
              { n: "04", t: "Monitoring", d: "We continuously track campaign performance, manage affiliates, and optimize promotional strategies to improve conversions.", i: Activity },
              { n: "05", t: "Reporting", d: "We provide detailed performance reports showing clicks, conversions, sales, and ROI so you can clearly understand your campaign success.", i: BarChart3 }
            ].map((step, i) => (
              <div key={i} className="p-8 bg-[#111] border border-white/10 rounded-3xl relative group overflow-hidden">
                <span className="text-6xl font-black text-white/5 absolute -right-2 -top-2 group-hover:text-primary/20 transition-colors">{step.n}</span>
                <step.i size={32} className="text-secondary mb-6" />
                <h3 className="text-xl font-bold text-white mb-4 uppercase">{step.t}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION 4: BENEFITS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
           <h2 className="text-2xl md:text-3xl font-black uppercase mb-10 text-white text-center">Benefits of Affiliate Marketing</h2>
           <p className="text-center text-gray-400 mb-12">Affiliate marketing allows brands to grow without high upfront advertising costs.</p>
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Pay Only for Results", i: DollarSign },
                { t: "Increased Brand Visibility", i: Eye },
                { t: "Higher Quality Leads", i: Zap },
                { t: "Expanded Marketing Reach", i: Megaphone },
                { t: "Improved Sales Performance", i: ShoppingBag },
                { t: "Scalable Growth Opportunities", i: TrendingUp }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-6 bg-[#111] border border-white/5 rounded-2xl items-center">
                   <item.i className="text-primary shrink-0" size={24} />
                   <span className="text-gray-300 font-bold text-sm uppercase tracking-wide">{item.t}</span>
                </div>
              ))}
           </div>
           <p className="mt-12 text-center text-gray-400 max-w-3xl mx-auto italic">
              Our affiliate marketing services in India help businesses build strong revenue channels through trusted partnerships.
           </p>
        </div>

        {/* --- SECTION 5: LOCAL & DATA-DRIVEN --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
           <div className="grid lg:grid-cols-2 gap-12 text-left">
              <div className="bg-[#111] p-10 rounded-[3rem] border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-6 text-primary">Local Affiliate Marketing Solutions</h2>
                 <p className="text-gray-400 leading-relaxed mb-6">
                    Businesses targeting local customers can benefit from region-focused affiliate campaigns. We help brands connect with local influencers, niche bloggers, and digital publishers to promote products within Delhi NCR and Noida markets.
                 </p>
                 <p className="text-gray-400 leading-relaxed">
                    This localized approach improves customer trust, increases engagement, and drives targeted traffic that converts into real business growth.
                 </p>
              </div>
              <div className="bg-primary/5 p-10 rounded-[3rem] border border-primary/20">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-6 text-white">Data-Driven Performance Strategies</h2>
                 <p className="text-gray-400 leading-relaxed mb-6">
                    Affiliate marketing success depends on data analysis and continuous optimization. Our team tracks affiliate performance metrics, conversion rates, customer behavior, and campaign ROI to ensure maximum effectiveness.
                 </p>
                 <p className="text-gray-400 leading-relaxed font-bold">
                    As a reliable performance marketing company in India, Software Bazar uses advanced tools and analytics to refine campaigns, enhance strategies, and deliver measurable results.
                 </p>
              </div>
           </div>
        </div>

        {/* --- SECTION 6: IMPORTANCE --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-2xl md:text-4xl font-black uppercase mb-8">Importance for Digital Growth</h2>
          <p className="text-gray-400 text-lg max-w-4xl mx-auto leading-relaxed">
            In today’s competitive digital landscape, businesses need cost-effective and scalable marketing solutions. Affiliate marketing allows companies to expand their reach through trusted partners while maintaining control over performance and budget. With the right strategy, brands can increase sales, build brand awareness, and grow faster without relying solely on traditional advertising channels.
          </p>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.2)]">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Partner with Software Bazar</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed uppercase tracking-widest font-bold">
             Your Affiliate Marketing Experts
          </p>
          <p className="text-gray-500 mb-10 text-base max-w-3xl mx-auto">
             Software Bazar is a trusted affiliate marketing agency in Noida, offering customized solutions tailored to your business goals. From affiliate recruitment to campaign optimization, we manage every aspect of your performance marketing strategy.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Start Performance Marketing <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default AffiliateMarketing;