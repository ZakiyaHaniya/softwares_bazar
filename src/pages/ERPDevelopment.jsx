import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Comprehensive import list to prevent ReferenceErrors
import { 
  Database, Server, Settings, ShieldCheck, BarChart3, 
  Users, Cloud, Layers, Zap, CheckCircle2, ArrowRight, 
  Lock, Cpu, Globe, Activity 
} from "lucide-react";
import { Link } from "react-router-dom";

const ErpDevelopment = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Custom Business ERP Development Services | SoftwareBazar" 
        description="SoftwareBazar provides custom business ERP development services in Delhi NCR and Noida to help companies centralize operations, improve efficiency, and scale with confidence." 
        url="custom-erp-development" 
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Poppins']">
        
        {/* --- MAIN CONTENT START --- */}
        {/* REDUCED GAP: pt-6 */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-24">
          
          {/* --- SECTION 1: HERO (Centered Heading) --- */}
          <div className="mb-24">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }} 
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight text-center"
            >
              Custom Business ERP <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Development Services</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Managing multiple business processes with disconnected systems slows growth and increases costs. SoftwareBazar provides custom business ERP development services in Delhi NCR and Noida to help companies centralize operations, improve efficiency, and scale with confidence.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Our ERP solutions are tailor-made, secure, and scalable—designed to fit your exact business workflow instead of forcing you to adapt to generic software.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Build My ERP <ArrowRight size={18} />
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
                      alt="Centralized ERP System Dashboard" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Database size={16} className="text-primary" /> System Integrated
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-[10px] text-green-500 font-bold uppercase">Live Sync</span>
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

          {/* --- SECTION 2: LEADING COMPANY --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Leading ERP Development Company in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              SoftwareBazar is a trusted ERP software development company in Noida, delivering robust, user-friendly ERP systems for startups, SMEs, and enterprises. We build ERP platforms that integrate finance, HR, sales, inventory, CRM, operations, and analytics into one powerful system.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-4">What Is Business ERP Development?</h3>
               <p className="text-gray-400 mb-6 text-base">
                  Business ERP (Enterprise Resource Planning) development involves creating a centralized software system that manages and automates all core business functions.
               </p>
               <ul className="grid md:grid-cols-2 gap-4">
                  {[
                     "Better decision-making through real-time data",
                     "Improved productivity and workflow automation",
                     "Reduced operational costs",
                     "Enhanced data security and control"
                  ].map((item, i) => (
                     <li key={i} className="flex items-center gap-3 text-gray-300 text-sm">
                        <CheckCircle2 size={16} className="text-secondary" /> {item}
                     </li>
                  ))}
               </ul>
            </div>
          </div>

          {/* --- SECTION 3: WHY CHOOSE US --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar for ERP Development?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             We don’t sell one-size-fits-all ERP software. We design, develop, and customize ERP systems based on your business structure.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              "Experienced ERP developers in Noida",
              "Custom ERP solutions for every industry",
              "Secure & scalable architecture",
              "Cloud-based & on-premise ERP options",
              "Seamless third-party integrations",
              "Affordable ERP development in Delhi NCR"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>

          {/* --- SECTION 4: SERVICE CATEGORIES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Business ERP Development Services
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Settings size={32} className="text-secondary" /> Custom ERP Software Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We develop fully customized ERP systems aligned with your business goals, processes, and future growth plans.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layers size={32} className="text-primary" /> ERP Module Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed mb-4">We build flexible ERP modules including:</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pl-12">
                   {["Finance & Accounting", "HR & Payroll", "Inventory & Supply Chain", "Sales & CRM", "Production & Operations", "Reporting & Analytics"].map((mod, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                         <div className="w-1.5 h-1.5 bg-secondary rounded-full" /> {mod}
                      </div>
                   ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Cloud size={32} className="text-secondary" /> Cloud-Based ERP Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our cloud ERP solutions in Noida provide secure access, scalability, and remote collaboration.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Globe size={32} className="text-primary" /> ERP Integration Services
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We integrate ERP systems with existing software, APIs, payment gateways, CRM tools, and third-party platforms.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Cpu size={32} className="text-secondary" /> ERP Maintenance & Support
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We provide ongoing ERP maintenance, upgrades, and performance optimization for long-term reliability.</p>
              </div>
          </div>

          {/* --- SECTION 5: STARTUPS & SEO --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">SEO & Performance-Optimized ERP</h2>
                <p className="text-gray-300 mb-8 text-lg">We ensure your ERP system supports business performance optimization and operational efficiency. Our platforms are:</p>
                <div className="space-y-4">
                   {[
                     "Fast & performance-optimized", "Secure with role-based access", 
                     "Data-driven & analytics-ready", "Scalable for future expansion"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Zap size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">For Startups & Enterprises</h2>
                <p className="text-gray-300 mb-8 text-lg">As a leading business ERP development company in Delhi NCR, we serve:</p>
                <div className="space-y-4">
                   {[
                     "Startups looking for scalable ERP systems", 
                     "SMEs upgrading from manual processes", 
                     "Enterprises replacing legacy ERP software"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Users size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Our ERP solutions grow with your business.</p>
             </div>
          </div>

          {/* --- SECTION 6: WHY NEEDED --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white text-center">Why Your Business Needs a Custom ERP System</h2>
            <p className="text-gray-300 mb-12 text-lg text-center max-w-4xl mx-auto">With SoftwareBazar’s ERP development services in Noida, you gain control, visibility, and efficiency.</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
               {[
                  { t: "Disconnected data", i: Activity },
                  { t: "Manual errors", i: ShieldCheck },
                  { t: "Slow reporting", i: BarChart3 },
                  { t: "Poor scalability", i: Server }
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
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Partner with SoftwareBazar for ERP Development</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re looking for a reliable ERP software development company in Delhi NCR and Noida, SoftwareBazar is your ideal partner.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Start Project <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default ErpDevelopment;