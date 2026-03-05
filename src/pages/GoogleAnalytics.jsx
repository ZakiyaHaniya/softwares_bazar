import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Comprehensive icon list verified to prevent ReferenceErrors
import { 
  BarChart3, Activity, PieChart, Target, Search, CheckCircle2, 
  ArrowRight, Settings, Tag, ShoppingCart, TestTube, 
  Layout, MousePointer2, TrendingUp, Users, Globe, 
  FileText, Rocket, Briefcase, GraduationCap, Building2, HeartPulse, Megaphone
} from "lucide-react";
import { Link } from "react-router-dom";

const GoogleAnalyticsSetup = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Professional Google Analytics Setup Services in Delhi NCR & Noida | SoftwareBazar" 
        description="SoftwareBazar offers professional Google Analytics Setup Services in Delhi NCR and Noida designed to help businesses track user activity and marketing results accurately." 
        url="google-analytics-setup" 
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Poppins']">
        
        {/* --- SECTION 1: HERO (Centered Heading) --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-24">
          
          <div className="mb-24">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }} 
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight text-center"
            >
              Professional Google Analytics <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Setup Services</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  If you want to understand how visitors interact with your website and how your digital marketing is performing, a proper analytics setup is essential. SoftwareBazar offers professional Google Analytics Setup Services in Delhi NCR and Noida designed to help businesses track user activity, website performance, and marketing results accurately. Our analytics experts configure advanced tracking systems so you can make smarter decisions based on real-time data.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  We help businesses implement Google Analytics 4 (GA4) with structured tracking, accurate event setup, and complete reporting systems. Whether you run an e-commerce store, corporate website, or startup platform, our analytics setup ensures that every click, visit, and conversion is tracked properly.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Setup My Analytics <ArrowRight size={18} />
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
                      alt="Google Analytics 4 Dashboard Analytics" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Activity size={16} className="text-primary" /> Real-Time Data
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-[10px] text-green-500 font-bold uppercase">Tracking Active</span>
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

          {/* --- SECTION 2: WHY YOUR BUSINESS NEEDS --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Why Your Business Needs Google Analytics Setup
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              Without proper analytics tracking, businesses cannot measure success or identify improvement areas. Our Analytics Setup Services in Noida and Delhi NCR help companies monitor customer behavior and understand what strategies are working.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest">Key benefits include:</h3>
               <div className="grid md:grid-cols-2 gap-6">
                  {[
                     "Track website visitors and user engagement",
                     "Measure conversions and business goals",
                     "Monitor digital marketing campaign performance",
                     "Improve SEO and advertising strategies",
                     "Identify top-performing pages and content",
                     "Optimize website design and user experience"
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm md:text-base font-medium">
                        <CheckCircle2 size={18} className="text-secondary shrink-0" /> {item}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl">
              A structured analytics setup helps you increase ROI and improve overall website performance.
            </p>
          </div>

          {/* --- SECTION 3: PROCESS --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Google Analytics Setup Process
          </h2>
          <p className="text-center text-gray-400 mb-16 max-w-4xl mx-auto text-lg">
             We follow a clear and professional process to ensure accurate data tracking:
          </p>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Search size={32} className="text-secondary" /> Business & Website Analysis
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We analyze your website structure, marketing goals, and tracking requirements before implementation.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Settings size={32} className="text-primary" /> GA4 Setup & Configuration
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our team sets up Google Analytics 4 with the correct data streams, filters, and event configurations.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Tag size={32} className="text-secondary" /> Google Tag Manager Integration
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We implement tag management systems to make tracking flexible and efficient.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Target size={32} className="text-primary" /> Event & Conversion Tracking
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We configure custom events such as form submissions, button clicks, downloads, and purchases.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <ShoppingCart size={32} className="text-secondary" /> E-commerce Tracking Setup
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">For online stores, we set up product tracking, revenue reports, and customer behavior insights.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <TestTube size={32} className="text-primary" /> Testing & Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We test analytics tracking thoroughly to ensure accurate reporting and performance monitoring.</p>
              </div>
          </div>

          {/* --- SECTION 4: FEATURES --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
             <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white text-center">Features of Our Analytics Setup Services</h2>
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { t: "Complete GA4 Setup", i: BarChart3 },
                  { t: "Conversion & Goal Tracking", i: Target },
                  { t: "Event Tracking Implementation", i: MousePointer2 },
                  { t: "E-commerce Integration", i: ShoppingCart },
                  { t: "Google Tag Manager Setup", i: Tag },
                  { t: "Campaign & UTM Config", i: Megaphone },
                  { t: "Cross-Domain Tracking", i: Globe },
                  { t: "Custom Reports & Dashboards", i: Layout },
                  { t: "Funnel & User Journeys", i: TrendingUp },
                  { t: "Real-Time Website Monitoring", i: Activity }
                ].map((item, i) => (
                   <div key={i} className="flex flex-col items-center gap-4 p-6 bg-black/40 border border-white/5 rounded-2xl text-center group hover:border-primary/50 transition-colors">
                      <item.i className="text-primary" size={28} />
                      <span className="text-xs font-bold uppercase tracking-widest text-gray-300">{item.t}</span>
                   </div>
                ))}
             </div>
             <p className="mt-12 text-center text-gray-400 font-medium italic">Our solutions help businesses across Delhi NCR, Noida, and India understand customer behavior and improve marketing performance.</p>
          </div>

          {/* --- SECTION 5: WHY CHOOSE US & INDUSTRIES --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Why Choose SoftwareBazar for Analytics?</h2>
                <div className="space-y-4">
                   {[
                     "Experienced analytics and digital marketing professionals",
                     "Customized tracking setup based on business goals",
                     "Advanced GA4 implementation",
                     "Affordable analytics services in India",
                     "Accurate performance reporting",
                     "Quick implementation and ongoing support",
                     "Data-driven strategies for business growth"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">We focus on helping businesses use data effectively to increase conversions and online success.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Industries We Work With</h2>
                <p className="text-gray-300 mb-8 text-lg">Our analytics services are ideal for:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {[
                     { t: "E-commerce Businesses", i: ShoppingCart },
                     { t: "Corporate Websites", i: Building2 },
                     { t: "Startup Companies", i: Rocket },
                     { t: "Service-Based Businesses", i: Briefcase },
                     { t: "Educational Platforms", i: GraduationCap },
                     { t: "Healthcare & Real Estate", i: Building2 },
                     { t: "Digital Marketing Agencies", i: Megaphone }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <item.i size={18} className="text-secondary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase">{item.t}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">No matter your business type, our analytics setup is customized for your growth needs.</p>
             </div>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with Analytics Setup Today</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              Track your website performance and understand your customers better with SoftwareBazar’s Google Analytics Setup Services in Delhi NCR & Noida. Our experts implement accurate analytics tracking systems so you can measure success and grow your business with confidence.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base font-black">
              Start Tracking <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default GoogleAnalyticsSetup;