import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is imported here to prevent ReferenceErrors
import { 
  MousePointer2, Target, TrendingUp, BarChart3, Search, 
  CheckCircle2, ArrowRight, Settings, ShieldCheck, 
  Monitor, ShoppingCart, Play, RefreshCw, MapPin, 
  Activity, PieChart, Zap, Globe, Briefcase, Rocket, Layout
} from "lucide-react";
import { Link } from "react-router-dom";

const GoogleAdsManagement = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Google Ads Management Services | PPC & Google Ads Experts in Noida – Software Bazar" 
        description="Boost your business with expert Google Ads Management services in Delhi NCR & Noida. Software Bazar delivers ROI-focused PPC campaigns and lead generation." 
        url="google-ads-management" 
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
            Google Ads <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Management Services</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-6 leading-relaxed text-base md:text-lg font-bold">
                Boost your business with expert Google Ads Management services in Delhi NCR & Noida. Software Bazar delivers ROI-focused PPC campaigns, lead generation strategies, and conversion-driven Google advertising solutions.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                In today’s competitive digital landscape, businesses need instant visibility, qualified traffic, and measurable growth. At Software Bazar, we provide result-driven Google Ads Management Services in Delhi designed to generate high-quality leads, increase conversions, and maximize your return on investment.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Our team of certified PPC specialists creates customized advertising strategies that target the right audience at the right time. Whether you are a startup, local business, e-commerce brand, or enterprise company, our Google Ads experts in Noida ensure your campaigns deliver measurable business growth.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Start My ROI Growth <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img src="https://images.unsplash.com/photo-1533750349088-cd871a92f312?q=80&w=2070&auto=format&fit=crop" alt="Google Ads Management Dashboard" className="w-full h-full object-cover opacity-80" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <MousePointer2 size={16} className="text-primary" /> Active Bidding
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest">Live Campaign</span>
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

        {/* --- SECTION 2: WHY CHOOSE US --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <div className="bg-[#111] p-10 rounded-[3rem] border border-white/10">
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
              Why Choose Software Bazar for Google Ads?
            </h2>
            <p className="text-gray-400 mb-10 text-lg">
              As a trusted Google Ads agency in Delhi NCR, we understand local markets, customer behavior, and competitive trends. Our strategic approach combines industry experience with advanced analytics.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { t: "Certified Google Ads Specialists", i: ShieldCheck },
                { t: "ROI-Focused PPC Management", i: TrendingUp },
                { t: "Advanced Keyword & Competitor Research", i: Search },
                { t: "Continuous Campaign Optimization", i: Settings },
                { t: "Transparent Reporting & Analytics", i: BarChart3 },
                { t: "Conversion-Focused Ad Strategy", i: Target }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-black/40 border border-white/5 rounded-2xl">
                  <item.i size={24} className="text-primary shrink-0" />
                  <span className="text-gray-300 font-bold text-sm uppercase tracking-wide">{item.t}</span>
                </div>
              ))}
            </div>
            <p className="mt-12 text-center text-secondary font-black uppercase tracking-widest text-xl">
              Drive targeted traffic and convert visitors into paying customers.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: PROCESS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-16 text-center text-primary">Our Management Process</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6">
            {[
              { n: "01", t: "Analysis", d: "In-depth competitor research to identify opportunities and create high-performing strategies.", i: BarChart3 },
              { n: "02", t: "Keywords", d: "We identify high-intent keywords relevant to your products or services in Delhi NCR & Noida.", i: Search },
              { n: "03", t: "Setup", d: "Creating compelling copies, optimized landing pages, and improving click-through rates.", i: Layout },
              { n: "04", t: "Tracking", d: "Transparent reports that track impressions, clicks, conversions, and campaign ROI.", i: Activity },
              { n: "05", t: "Refinement", d: "Monitoring daily, optimizing bids, and testing creatives for consistent growth.", i: RefreshCw }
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

        {/* --- SECTION 4: TYPES OF SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 rounded-[3rem] border border-white/10">
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-center">Types of Google Ads We Offer</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Search Ads", d: "For high-intent customer targeting.", i: Search },
                { t: "Display Advertising", d: "For visual brand awareness.", i: Monitor },
                { t: "Shopping Ads", d: "For e-commerce inventory sales.", i: ShoppingCart },
                { t: "Video Ads", d: "YouTube advertising strategies.", i: Play },
                { t: "Remarketing", d: "To re-engage past website visitors.", i: RefreshCw },
                { t: "Local Google Ads", d: "Targeting nearby customers.", i: MapPin }
              ].map((service, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl flex gap-4">
                  <div className="p-3 bg-primary/10 rounded-xl h-fit"><service.i size={24} className="text-primary" /></div>
                  <div>
                    <h4 className="text-white font-bold uppercase mb-1">{service.t}</h4>
                    <p className="text-gray-400 text-xs">{service.d}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-gray-500 font-medium italic">Reach your audience across all major digital platforms with Software Bazar.</p>
          </div>
        </div>

        {/* --- SECTION 5: BENEFITS & LOCAL --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
           <div className="grid lg:grid-cols-2 gap-16">
              <div>
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Benefits for Your Business</h2>
                 <div className="space-y-4">
                    {[
                      "Generate instant leads and sales",
                      "Increase website traffic quickly",
                      "Target specific locations like Noida & Delhi NCR",
                      "Control advertising budget and spending",
                      "Track performance with real-time analytics",
                      "Improve brand awareness and online presence"
                    ].map((benefit, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <CheckCircle2 size={20} className="text-green-500 shrink-0" />
                         <span className="text-gray-300 text-sm font-medium uppercase tracking-wide">{benefit}</span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-6 text-primary flex items-center gap-3">
                    <MapPin /> Local Management
                 </h2>
                 <p className="text-gray-400 leading-relaxed">
                    Our localized advertising strategies help you reach people searching for services “near me” in Delhi NCR & Noida. We use geo-targeting, local keyword strategies, and audience segmentation to connect your ads with the right local customers. Our Google advertising company in India helps local businesses dominate regional search results.
                 </p>
              </div>
           </div>
        </div>

        {/* --- SECTION 6: DIGITAL GROWTH --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-2xl md:text-4xl font-black uppercase mb-8">Why Google Ads is Essential for Growth</h2>
          <p className="text-gray-400 text-lg max-w-4xl mx-auto leading-relaxed">
            Search engines have become the primary platform where customers find products and services. A well-managed campaign ensures your business appears at the top of search results when potential customers are ready to buy. At Software Bazar, we combine creativity with analytics to maximize campaign success.
          </p>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Partner with Software Bazar</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed uppercase tracking-widest font-bold">
             Your Google Ads Experts in Noida
          </p>
          <p className="text-gray-500 mb-10 text-base max-w-3xl mx-auto">
             Whether you want to increase leads, boost sales, or improve brand awareness, our tailored strategies help you achieve your marketing goals effectively.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base font-black">
            Get Measurable Results <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default GoogleAdsManagement;