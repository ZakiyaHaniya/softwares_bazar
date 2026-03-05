import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Comprehensive icon list verified to prevent ReferenceErrors (Target included)
import { 
  MousePointerClick, Target, TrendingUp, DollarSign, BarChart3, Search, 
  CheckCircle2, ArrowRight, Layout, Megaphone, FileText, Activity, 
  Settings, ShieldCheck, Briefcase, PlayCircle, ShoppingCart, 
  Smartphone, PenTool, Globe, Building2, HeartPulse, GraduationCap, Landmark, Rocket
} from "lucide-react";
import { Link } from "react-router-dom";

const PayPerClick = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Pay Per Click (PPC) Services in Delhi NCR | Google Ads & Paid Advertising Experts – SoftwareBazar" 
        description="SoftwareBazar offers professional Pay Per Click (PPC) Services in Delhi NCR designed to generate instant traffic, qualified leads, and higher conversions." 
        url="pay-per-click-services" 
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
              Pay Per Click (PPC) <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Services in Delhi NCR</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
              {/* Left Column: Content */}
              <div>
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  In today’s competitive online market, businesses need fast and targeted results. SoftwareBazar offers professional Pay Per Click (PPC) Services in Delhi NCR designed to generate instant traffic, qualified leads, and higher conversions. Our PPC experts create data-driven advertising strategies that help businesses reach the right audience at the right time.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  We specialize in managing Google Ads, search ads, display campaigns, remarketing ads, and performance marketing strategies to ensure your brand gets maximum visibility. With carefully optimized campaigns, we help businesses achieve measurable growth and better return on investment.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Maximize My ROI <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
                      alt="Digital Advertising PPC Analytics" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <MousePointerClick size={16} className="text-primary" /> Active Bidding
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
                            <span className="text-[10px] text-blue-500 font-bold uppercase">Optimizing</span>
                          </div>
                       </div>
                       <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "97%" }}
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
            Why PPC Advertising Is Important for Business Growth
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              PPC advertising is one of the fastest ways to increase website traffic and generate potential customers. Unlike organic marketing methods, paid advertising provides immediate visibility and measurable results.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest">Benefits of PPC services include:</h3>
               <div className="grid md:grid-cols-2 gap-6">
                  {[
                     { t: "Instant traffic from targeted audiences", i: TrendingUp },
                     { t: "Increased website leads and sales", i: BarChart3 },
                     { t: "Full control over advertising budget", i: DollarSign },
                     { t: "Precise audience targeting and location-based marketing", i: Target },
                     { t: "Measurable campaign performance", i: Activity },
                     { t: "Strong brand visibility on search engines", i: Search }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm md:text-base font-medium">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl">
              Our PPC Services in Noida are designed to help businesses maximize ad performance and improve marketing efficiency.
            </p>
          </div>

          {/* --- SECTION 3: PROCESS --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our PPC Campaign Management Process
          </h2>
          <p className="text-center text-gray-400 mb-16 max-w-4xl mx-auto text-lg">
             SoftwareBazar follows a structured approach to ensure every campaign delivers maximum performance.
          </p>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Search size={32} className="text-secondary" /> Business & Keyword Research
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We identify the most relevant keywords and analyze competitors to create a strong campaign foundation.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Settings size={32} className="text-primary" /> Campaign Strategy & Setup
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our team builds well-structured campaigns with optimized ad groups, targeting settings, and bidding strategies.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <PenTool size={32} className="text-secondary" /> Ad Copy Creation & Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We create compelling ad copies and creatives that encourage users to click and take action.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-primary" /> Landing Page Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We optimize landing pages to improve user experience and increase conversion rates.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Activity size={32} className="text-secondary" /> Conversion Tracking & Analytics
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Advanced tracking tools help us measure campaign performance and identify improvement opportunities.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <TrendingUp size={32} className="text-primary" /> Performance Monitoring & Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We continuously monitor ads, adjust strategies, and optimize bids to achieve the best results.</p>
              </div>
          </div>

          {/* --- SECTION 4: FEATURES --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
             <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white text-center">Features of Our PPC Services</h2>
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { t: "Google Search Ads Management", i: Search },
                  { t: "Display Advertising Campaigns", i: Layout },
                  { t: "Remarketing & Retargeting Campaigns", i: Target },
                  { t: "YouTube & Video Advertising", i: PlayCircle },
                  { t: "Shopping Ads for E-commerce", i: ShoppingCart },
                  { t: "Mobile Advertising Campaigns", i: Smartphone },
                  { t: "Conversion Tracking Setup", i: ShieldCheck },
                  { t: "Campaign Performance Reports", i: FileText },
                  { t: "Keyword & Competitor Analysis", i: BarChart3 },
                  { t: "A/B Testing & Ad Optimization", i: Activity }
                ].map((item, i) => (
                   <div key={i} className="flex flex-col items-center gap-4 p-6 bg-black/40 border border-white/5 rounded-2xl text-center group hover:border-primary/50 transition-colors">
                      <item.i className="text-primary" size={28} />
                      <span className="text-xs font-bold uppercase tracking-widest text-gray-300">{item.t}</span>
                   </div>
                ))}
             </div>
             <p className="mt-12 text-center text-gray-400 font-medium italic">Our PPC services are designed to deliver real business results for companies across Delhi NCR, Noida, and India.</p>
          </div>

          {/* --- SECTION 5: WHY CHOOSE US & INDUSTRIES --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Why Choose SoftwareBazar for PPC?</h2>
                <div className="space-y-4">
                   {[
                     "Experienced PPC and digital marketing specialists",
                     "Customized campaign strategies for each business",
                     "Advanced keyword targeting and bidding techniques",
                     "Data-driven decision making",
                     "Transparent reporting and communication",
                     "Continuous campaign optimization",
                     "Focus on ROI and business growth"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">We ensure that every advertising campaign is aligned with your business goals and delivers measurable results.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Industries We Serve</h2>
                <p className="text-gray-300 mb-8 text-lg">Our PPC advertising services work effectively for multiple industries:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {[
                     { t: "E-commerce & Retail", i: ShoppingCart },
                     { t: "IT & Software Companies", i: Briefcase },
                     { t: "Real Estate Firms", i: Building2 },
                     { t: "Healthcare & Clinics", i: HeartPulse },
                     { t: "Education & Training", i: GraduationCap },
                     { t: "Financial Services", i: Landmark },
                     { t: "Service-Based & Startups", i: Globe }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <item.i size={18} className="text-secondary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase">{item.t}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Our customized advertising strategies help businesses reach potential customers and improve overall marketing performance.</p>
             </div>
          </div>

          {/* --- SECTION 6: BENEFITS --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white text-center">Benefits of Professional PPC Management</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
               {[
                  "Generate high-quality leads quickly",
                  "Increase website traffic and engagement",
                  "Improve conversion rates with optimized ads",
                  "Reach local audiences in Delhi NCR & Noida",
                  "Strengthen brand visibility across search engines",
                  "Gain valuable marketing insights through analytics"
               ].map((text, i) => (
                  <div key={i} className="p-6 bg-black/40 rounded-2xl border border-white/5 flex gap-4 items-start">
                     <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                     <p className="text-sm font-bold uppercase text-gray-400">{text}</p>
                  </div>
               ))}
            </div>
            <p className="mt-12 text-center text-gray-300 text-lg font-bold">By combining creativity, technology, and marketing expertise, we help businesses achieve consistent growth through paid advertising.</p>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with PPC Advertising Today</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you want fast results, targeted traffic, and increased sales, choose SoftwareBazar’s Pay Per Click (PPC) Services in Noida. Our team creates high-performing advertising campaigns that help your business stand out in a competitive digital market.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base font-black">
              Start PPC Campaign <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default PayPerClick;