import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Verified comprehensive icon list to prevent ReferenceErrors
import { 
  Network, ShieldCheck, RefreshCw, Layers, CheckCircle2, 
  ArrowRight, CreditCard, Database, Activity, Lock, 
  Rocket, AlertTriangle, Globe, Code, Server, Zap, Target
} from "lucide-react";
import { Link } from "react-router-dom";

const ApiIntegration = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="API Integration Services in Delhi NCR | SoftwareBazar" 
        description="SoftwareBazar provides custom API integration services in Delhi NCR and Noida to connect your applications, platforms, and tools into one seamless digital ecosystem." 
        url="api-integration-services" 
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
              API Integration <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Services in Delhi NCR</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Disconnected systems slow down business growth and increase manual work. SoftwareBazar provides custom API integration services in Delhi NCR and Noida to connect your applications, platforms, and tools into one seamless digital ecosystem.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  We design and integrate secure, scalable, and high-performance APIs that automate workflows, improve data accuracy, and enhance overall business efficiency.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Connect My Systems <ArrowRight size={18} />
                </Link>
              </div>

              {/* Right Column: Fresh Reliable Image with Overlay */}
              <motion.div 
                 initial={{ opacity: 0, x: 30 }} 
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="relative"
              >
                 <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                    {/* FIXED: Replaced non-loading image with a reliable technology/network image */}
                    <img 
                      src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" 
                      alt="Secure API Network Integration" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Network size={16} className="text-primary" /> Data Flow Active
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
                            <span className="text-[10px] text-blue-500 font-bold uppercase">Syncing</span>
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

          {/* --- SECTION 2: TRUSTED COMPANY --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Trusted API Integration Company in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              SoftwareBazar is a reliable API integration company in Noida, helping startups, SMEs, and enterprises integrate third-party and custom APIs with websites, mobile apps, ERP, CRM, and cloud platforms.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-4">What Is API Integration?</h3>
               <p className="text-gray-400 mb-6 text-base">
                  API (Application Programming Interface) integration allows different software systems to communicate and share data automatically.
               </p>
               <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                     "Eliminate manual data entry", "Sync data in real time", 
                     "Improve system performance", "Scale operations easily", 
                     "Enhance customer experience"
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-2 text-gray-300 text-sm">
                        <CheckCircle2 size={14} className="text-secondary" /> {item}
                     </div>
                  ))}
               </div>
            </div>
          </div>

          {/* --- SECTION 3: WHY CHOOSE US --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar for API Integration?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             We focus on security, performance, and long-term scalability.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              "Experienced API integration developers in Noida",
              "Secure & scalable API architecture",
              "REST & JSON-based integrations",
              "Third-party & custom API integration",
              "Performance-optimized data handling",
              "Affordable API integration services Delhi NCR"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>

          {/* --- SECTION 4: OUR SERVICES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our API Integration Services
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Globe size={32} className="text-secondary" /> Third-Party API Integration
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed mb-4">We integrate APIs from popular platforms including:</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pl-12">
                   {["Payment gateways", "SMS & Email services", "Shipping & logistics systems", "CRM & ERP platforms", "Marketing automation tools"].map((li, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                         <div className="w-1.5 h-1.5 bg-secondary rounded-full" /> {li}
                      </div>
                   ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Code size={32} className="text-primary" /> Custom API Development & Integration
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We build custom APIs tailored to your business logic and integrate them across systems.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <CreditCard size={32} className="text-secondary" /> Payment Gateway API Integration
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Secure integration of payment gateway APIs for smooth online transactions.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Database size={32} className="text-primary" /> ERP & CRM API Integration
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We connect ERP and CRM systems for real-time business insights and automation.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Activity size={32} className="text-secondary" /> API Testing & Maintenance
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Ongoing API monitoring, testing, optimization, and support to ensure reliability.</p>
              </div>
          </div>

          {/* --- SECTION 5: SECURITY & STARTUPS --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Secure & SEO-Safe Integration</h2>
                <p className="text-gray-300 mb-8 text-lg">Our API integration services in Noida ensure:</p>
                <div className="space-y-4">
                   {[
                     "Secure authentication & authorization", "Data encryption & access control", 
                     "High performance & low latency", "No negative impact on SEO"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Lock size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">For Startups & Enterprises</h2>
                <p className="text-gray-300 mb-8 text-lg">As a leading API integration service provider, we work with:</p>
                <div className="space-y-4">
                   {[
                     "Startups automating workflows", 
                     "SMEs integrating multiple tools", 
                     "Enterprises managing complex systems"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Rocket size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Our solutions are future-ready and scalable.</p>
             </div>
          </div>

          {/* --- SECTION 6: IMPORTANCE --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white text-center">Why API Integration Is Essential</h2>
            <p className="text-gray-300 mb-12 text-lg text-center max-w-4xl mx-auto">With SoftwareBazar’s API integration services in Noida, your systems work smarter, faster, and together.</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
               {[
                  { t: "Data silos", i: Server },
                  { t: "Manual errors", i: AlertTriangle },
                  { t: "Slow operations", i: Zap },
                  { t: "Limited scalability", i: Layers }
               ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-3 p-6 bg-black/40 rounded-2xl border border-white/5 text-center">
                     <item.i className="text-red-500" size={32} />
                     <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Eliminate: {item.t}</p>
                  </div>
               ))}
            </div>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Partner with SoftwareBazar for API Integration</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              SoftwareBazar is a reliable API integration company in Noida. We provide custom API integration services to connect your apps, platforms, and tools.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Start Integration <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default ApiIntegration;