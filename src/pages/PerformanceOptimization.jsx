import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Added 'Monitor' to the import list to prevent the ReferenceError
import { 
  Zap, BarChart3, Settings, Target, Users, Search, 
  CheckCircle2, ArrowRight, Cpu, MousePointer2, 
  TrendingUp, Gauge, PieChart, ShieldCheck, Monitor
} from "lucide-react";
import { Link } from "react-router-dom";

const BusinessPerformanceOptimization = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Business Performance Optimization Services | SoftwareBazar" 
        description="SoftwareBazar offers professional business performance optimization services in Delhi NCR and Noida to help businesses scale faster, reduce inefficiencies, and improve ROI." 
        url="business-performance-optimization" 
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Poppins']">
        
        {/* --- MAIN CONTENT START --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-24">
          
          {/* --- SECTION 1: HERO (Centered Heading) --- */}
          <div className="mb-24">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }} 
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight text-center"
            >
              Business Performance <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Optimization Services</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  In today’s competitive digital world, growth doesn’t come from effort alone—it comes from optimized performance. If your business processes, website, marketing funnels, or systems are underperforming, you’re losing revenue every day. SoftwareBazar offers professional business performance optimization services in Delhi NCR and Noida to help businesses scale faster, reduce inefficiencies, and improve ROI.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  We optimize your operations, digital systems, customer journeys, and performance metrics to unlock real, measurable growth.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Optimize My Business <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" 
                      alt="Business Data Performance Analytics" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Gauge size={16} className="text-primary" /> Performance Index
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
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

          {/* --- SECTION 2: TRUSTED COMPANY --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Trusted Business Performance Optimization Company in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              SoftwareBazar is a results-driven business performance optimization company in Noida, helping startups, SMEs, and enterprises improve productivity, conversions, and operational efficiency.
            </p>
            <p className="font-bold text-white text-xl">
              Our approach combines data analysis, technology optimization, automation, and strategic improvements—not guesswork.
            </p>
          </div>

          {/* --- SECTION 3: WHAT IS OPTIMIZATION --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
             <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">What Is Business Performance Optimization?</h2>
             <p className="text-gray-400 mb-12 text-center max-w-4xl mx-auto">
                Business performance optimization focuses on improving how your business works across:
             </p>
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { t: "Operational workflows", i: Settings },
                  { t: "Website & digital performance", i: Monitor },
                  { t: "Sales & marketing funnels", i: Target },
                  { t: "Customer experience", i: Users },
                  { t: "System efficiency & automation", i: Cpu },
                  { t: "Cost reduction & scalability", i: TrendingUp }
                ].map((item, i) => (
                   <div key={i} className="flex items-center gap-4 p-5 bg-black/40 border border-white/5 rounded-2xl">
                      <item.i className="text-primary" size={24} />
                      <span className="text-sm font-bold uppercase tracking-widest text-gray-200">{item.t}</span>
                   </div>
                ))}
             </div>
             <p className="mt-12 text-center text-primary font-bold italic">As a leading business optimization agency in Delhi NCR, we identify bottlenecks and convert them into growth opportunities.</p>
          </div>

          {/* --- SECTION 4: WHY CHOOSE US --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar for Performance Optimization?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             We don’t apply generic solutions. We build custom optimization strategies aligned with your business goals.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              "Experienced business optimization consultants in Noida",
              "Data-driven performance analysis",
              "Process automation & system optimization",
              "Website & conversion rate optimization (CRO)",
              "Scalable solutions for startups & enterprises",
              "Affordable pricing with measurable results"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>

          {/* --- SECTION 5: OUR SERVICES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Business Performance Optimization Services
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <TrendingUp size={32} className="text-secondary" /> Operational Process Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We streamline internal workflows to eliminate delays, reduce costs, and improve productivity.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Monitor size={32} className="text-primary" /> Website & Digital Performance Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We optimize website speed, UX, conversions, and performance metrics to improve user engagement and lead generation.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <MousePointer2 size={32} className="text-secondary" /> Sales Funnel & Conversion Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our conversion rate optimization services in Noida help turn visitors into customers through data-backed improvements.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Cpu size={32} className="text-primary" /> Automation & System Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We implement smart automation tools to reduce manual work and improve operational efficiency.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <BarChart3 size={32} className="text-secondary" /> Data & Performance Analytics
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We track KPIs, analyze performance gaps, and deliver actionable insights for growth.</p>
              </div>
          </div>

          {/* --- SECTION 6: SEO & STARTUPS --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">SEO-Optimized Business Strategy</h2>
                <p className="text-gray-300 mb-8 text-lg">Our business performance optimization services in Delhi NCR are aligned with digital growth:</p>
                <div className="space-y-4">
                   {[
                     "SEO & website performance improvements", "User behavior analysis", 
                     "Funnel performance tracking", "Mobile & page speed optimization",
                     "ROI-focused optimization strategies"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Search size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">This ensures your business performs better online and offline.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Optimization for Startups</h2>
                <p className="text-gray-300 mb-8 text-lg">We specialize in startup business performance optimization in Noida, helping early-stage businesses:</p>
                <div className="space-y-4">
                   {[
                     "Improve scalability", "Reduce operational waste", 
                     "Increase conversion rates", "Optimize resources",
                     "Prepare for rapid growth"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Zap size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Whether you’re a startup or an established enterprise, we build future-ready optimization frameworks.</p>
             </div>
          </div>

          {/* --- SECTION 7: AFFORDABILITY & IMPORTANCE --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white text-center">Affordable Performance Optimization in Noida</h2>
            <p className="text-gray-300 mb-12 text-lg text-center max-w-4xl mx-auto">We offer cost-effective services in Delhi NCR with performance-based strategies.</p>
            
            <div className="grid md:grid-cols-2 gap-8 pt-12 border-t border-white/10">
               <div>
                  <h3 className="text-xl font-bold text-white uppercase mb-4">Why Optimization Is Essential</h3>
                  <ul className="space-y-3">
                     {[
                        "Lower high operational costs", "Fix low conversion rates", 
                        "Improve poor customer experience", "Overcome slow growth",
                        "Optimize inefficient systems"
                     ].map((li, i) => (
                        <li key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                           <PieChart size={14} className="text-primary" /> {li}
                        </li>
                     ))}
                  </ul>
               </div>
               <div className="bg-black/40 p-6 rounded-2xl border border-white/5 flex items-center">
                  <p className="text-gray-300 text-base leading-relaxed italic">
                     "With SoftwareBazar’s business performance optimization services in Noida, you gain speed, clarity, and competitive advantage."
                  </p>
               </div>
            </div>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Partner with SoftwareBazar for Smarter Growth</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re searching for a trusted business performance optimization company in Delhi NCR and Noida, SoftwareBazar is your growth partner. We turn inefficiencies into opportunities and data into results.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Start Optimizing <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default BusinessPerformanceOptimization;