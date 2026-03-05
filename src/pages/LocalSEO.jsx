import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component is imported here to prevent ReferenceErrors
import { 
  MapPin, Search, Target, TrendingUp, CheckCircle2, ArrowRight, 
  Layout, MessageSquare, Users, BarChart3, Settings, ShieldCheck, 
  Smartphone, Activity, Building2, HeartPulse, GraduationCap, 
  Utensils, Store, Briefcase, Rocket, Globe, FileText, Star, Zap, PenTool
} from "lucide-react";
import { Link } from "react-router-dom";

const LocalSeoAgency = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Local SEO Agency | Local SEO Company for Business Growth – SoftwareBazar" 
        description="SoftwareBazar is a trusted Local SEO Agency in Delhi NCR and Noida, helping businesses increase visibility, attract local customers, and generate high-quality leads." 
        url="local-seo-agency" 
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
              Local SEO Agency for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Business Growth</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
              {/* Left Column: Content */}
              <div>
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  If you want your business to appear in “near me” searches, Google Maps, and local listings, you need a strong local SEO strategy. SoftwareBazar is a trusted Local SEO Agency in Delhi NCR and Noida, helping businesses increase visibility, attract local customers, and generate high-quality leads from nearby searches.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Our team focuses on improving your business presence in local search results through advanced optimization techniques, location-based keywords, and Google Business Profile management. Whether you run a local shop, service company, or professional business, our local SEO solutions help you stand out in your area.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Stand Out Locally <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2069&auto=format&fit=crop" 
                      alt="Local SEO Google Maps Optimization" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <MapPin size={16} className="text-primary" /> Near Me Presence
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-[10px] text-green-500 font-bold uppercase">Top 3 Map Pack</span>
                          </div>
                       </div>
                       <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "98%" }}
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
            Why Local SEO Is Important for Your Business
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              Local SEO is essential for businesses that want to attract customers within specific locations. With more people searching online for nearby services, a strong local presence can significantly improve your business performance.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest">Key benefits include:</h3>
               <div className="grid md:grid-cols-2 gap-6">
                  {[
                     { t: "Appear in Google Maps and local search results", i: MapPin },
                     { t: "Increase visibility for nearby customers", i: Search },
                     { t: "Generate local leads and phone inquiries", i: Target },
                     { t: "Improve website traffic from location-based searches", i: TrendingUp },
                     { t: "Strengthen brand credibility in your area", i: ShieldCheck },
                     { t: "Gain a competitive advantage in Delhi NCR & Noida", i: BarChart3 }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm md:text-base font-medium">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl">
              Our Local SEO Company in Noida and Delhi NCR focuses on helping businesses grow through targeted local search optimization.
            </p>
          </div>

          {/* --- SECTION 3: STRATEGY --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Local SEO Strategy
          </h2>
          <p className="text-center text-gray-400 mb-16 max-w-4xl mx-auto text-lg">
             SoftwareBazar uses a structured approach to improve your local search rankings and attract relevant customers.
          </p>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Globe size={32} className="text-secondary" /> Google Business Profile Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We optimize your business listing with accurate details, keywords, images, and regular updates to improve visibility on Google Maps.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Search size={32} className="text-primary" /> Local Keyword Research
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our team identifies high-performing location-based keywords such as “near me,” “Delhi NCR,” and “Noida” to target local audiences effectively.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-secondary" /> On-Page Local SEO Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We optimize website content, meta tags, and service pages with location-specific keywords to improve local search rankings.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <FileText size={32} className="text-primary" /> Local Citations & Directory Listings
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We list your business on trusted directories and local platforms to improve credibility and search authority.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Star size={32} className="text-secondary" /> Customer Review Management
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We help you build positive customer reviews that increase trust and improve your local ranking.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Activity size={32} className="text-primary" /> Performance Tracking & Reporting
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We monitor keyword rankings, traffic growth, and local search performance to ensure continuous improvement.</p>
              </div>
          </div>

          {/* --- SECTION 4: FEATURES --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
             <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white text-center">Features of Our Local SEO Services</h2>
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { t: "Google Business Profile Setup & Optimization", i: Globe },
                  { t: "Local Keyword Research & Optimization", i: Search },
                  { t: "Location-Based Content Creation", i: PenTool },
                  { t: "Local Directory Submissions", i: FileText },
                  { t: "Online Reputation & Review Management", i: Star },
                  { t: "Google Maps Optimization", i: MapPin },
                  { t: "Mobile-Friendly SEO Enhancements", i: Smartphone },
                  { t: "Local Competitor Analysis", i: BarChart3 },
                  { t: "Conversion Tracking & Analytics", i: Target },
                  { t: "Monthly Performance Reporting", i: Activity }
                ].map((item, i) => (
                   <div key={i} className="flex flex-col items-center gap-4 p-6 bg-black/40 border border-white/5 rounded-2xl text-center group hover:border-primary/50 transition-colors">
                      <item.i size={28} className="text-primary" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300">{item.t}</span>
                   </div>
                ))}
             </div>
             <p className="mt-12 text-center text-gray-400 font-medium italic">Our local SEO services help businesses across Delhi NCR, Noida, and India improve their online visibility and attract more local customers.</p>
          </div>

          {/* --- SECTION 5: WHY CHOOSE US & INDUSTRIES --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Why Choose SoftwareBazar for Local SEO?</h2>
                <div className="space-y-4">
                   {[
                     "Experienced local SEO professionals",
                     "Customized strategies for each business location",
                     "Strong understanding of Delhi NCR & Noida market",
                     "Data-driven SEO techniques",
                     "Transparent reporting and communication",
                     "Continuous optimization for better rankings",
                     "Focus on local lead generation and business growth"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3 text-gray-300 text-base">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span>{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">We help businesses connect with nearby customers and increase local search visibility effectively.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Industries We Serve</h2>
                <p className="text-gray-300 mb-8 text-lg">Our local SEO services are ideal for:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {[
                     { t: "Local Service Providers", i: Settings },
                     { t: "Clinics & Healthcare Centers", i: HeartPulse },
                     { t: "Real Estate Agencies", i: Building2 },
                     { t: "Education & Coaching", i: GraduationCap },
                     { t: "Restaurants & Hospitality", i: Utensils },
                     { t: "Retail Shops & Showrooms", i: Store },
                     { t: "Professional Agencies", i: Briefcase }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-gray-300 text-sm font-bold uppercase">
                         <item.i size={18} className="text-secondary shrink-0" />
                         <span>{item.t}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Each local SEO strategy is customized to your business type and target location.</p>
             </div>
          </div>

          {/* --- SECTION 6: BENEFITS --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white text-center">Benefits of Professional Local SEO Services</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
               {[
                  "Increase local website traffic and customer visits",
                  "Improve Google Maps visibility",
                  "Generate local leads and phone calls",
                  "Strengthen brand trust within your community",
                  "Enhance online reputation through reviews",
                  "Achieve long-term growth through organic search"
               ].map((text, i) => (
                  <div key={i} className="p-6 bg-black/40 rounded-2xl border border-white/5 flex gap-4 items-start">
                     <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                     <p className="text-sm font-bold uppercase text-gray-400">{text}</p>
                  </div>
               ))}
            </div>
            <p className="mt-12 text-center text-gray-300 text-lg font-bold italic">Local SEO helps businesses build strong digital visibility within their target locations.</p>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with a Local SEO Agency Today</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              Boost your local online presence with SoftwareBazar’s Local SEO Services in Delhi NCR & Noida. Our experts help your business rank higher in local search results and attract nearby customers who are ready to take action.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base font-black">
              Start Local SEO <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default LocalSeoAgency;