import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Comprehensive icon list verified to prevent ReferenceErrors
import { 
  Users, TrendingUp, ShieldCheck, Search, Zap, CheckCircle2, ArrowRight, 
  Briefcase, PhoneCall, MessageSquare, Database, Layout, Settings, BarChart3, 
  Globe, RefreshCw, Lock, Smartphone, Home, Activity, BookOpen, ShoppingCart, 
  Server, Layers
} from "lucide-react";
import { Link } from "react-router-dom";

const CrmDevelopment = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="CRM Development Company | SoftwareBazar" 
        description="SoftwareBazar offers custom CRM development services in Delhi NCR and Noida designed to streamline sales, automate workflows, and build long-term customer relationships." 
        url="crm-development-company" 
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
              className="text-3xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight text-center"
            >
              CRM Development <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Company</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Managing customers manually slows growth. At SoftwareBazar, we offer custom CRM development services in Delhi NCR and Noida that help businesses streamline sales, automate workflows, and build long-term customer relationships.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Our CRM solutions are secure, scalable, and tailored to your business processes.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Build My CRM <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" 
                      alt="CRM Sales Dashboard and Analytics" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Users size={16} className="text-primary" /> Customer Insights
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                          </div>
                       </div>
                       <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "94%" }}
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

          {/* --- SECTION 2: BEST SERVICES --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Best CRM Development Services in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              As a leading CRM development company in Noida, SoftwareBazar designs intelligent systems that centralize customer data, improve team collaboration, and boost productivity.
            </p>
            <p className="font-bold text-white text-xl">
              Whether you’re a startup or an enterprise, we build CRMs that grow with you.
            </p>
          </div>

          {/* --- SECTION 3: WHAT IS CRM --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
             <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">What Is a CRM System?</h2>
             <p className="text-gray-400 mb-12 text-center max-w-4xl mx-auto">
                A CRM (Customer Relationship Management) system helps businesses manage leads, customers, and operations efficiently.
             </p>
             <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
                {[
                  { t: "Manage leads & customers", i: Users },
                  { t: "Track sales pipelines", i: TrendingUp },
                  { t: "Automate follow-ups", i: RefreshCw },
                  { t: "Improve customer support", i: MessageSquare },
                  { t: "Analyze performance data", i: BarChart3 }
                ].map((item, i) => (
                   <div key={i} className="flex flex-col items-center gap-4 p-5 bg-black/40 border border-white/5 rounded-2xl text-center">
                      <item.i className="text-primary" size={28} />
                      <span className="text-xs font-bold uppercase tracking-widest text-gray-300">{item.t}</span>
                   </div>
                ))}
             </div>
             <p className="mt-12 text-center text-primary font-bold italic">Our CRM software development services in Delhi NCR give you full control over customer interactions.</p>
          </div>

          {/* --- SECTION 4: WHY CHOOSE US --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar for CRM Development?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             We focus on business logic, usability, and performance.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              "Custom CRM development experts in Noida",
              "Role-based user access",
              "Secure database architecture",
              "Mobile-friendly CRM solutions",
              "Integration with third-party tools",
              "Scalable & future-ready CRM systems"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>

          {/* --- SECTION 5: OUR SOLUTIONS --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our CRM Development Solutions
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Briefcase size={32} className="text-secondary" /> Custom CRM Software Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Fully tailored CRM platforms designed around your business workflow.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <TrendingUp size={32} className="text-primary" /> Sales CRM Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Track leads, manage pipelines, automate follow-ups, and close deals faster.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <PhoneCall size={32} className="text-secondary" /> Customer Support CRM
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Improve response time and customer satisfaction with ticket-based systems.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layers size={32} className="text-primary" /> CRM Integration Services
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Integrate CRM with email, ERP, accounting software, APIs, and payment gateways.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <RefreshCw size={32} className="text-secondary" /> CRM Upgrade & Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Enhance performance, features, and security of existing CRM systems.</p>
              </div>
          </div>

          {/* --- SECTION 6: SEO & INDUSTRIES --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">SEO & Performance Focus</h2>
                <p className="text-gray-300 mb-8 text-lg">Our CRM development services in Noida ensure:</p>
                <div className="space-y-4">
                   {[
                     "Fast system performance", "Secure cloud or server hosting", 
                     "Clean UI/UX for easy adoption", "Real-time data synchronization", 
                     "GDPR-ready & secure systems"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Zap size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">CRM Solutions for All Industries</h2>
                <p className="text-gray-300 mb-8 text-lg">We develop CRM software for:</p>
                <div className="grid grid-cols-2 gap-4">
                   {[
                     { t: "Real estate", i: Home },
                     { t: "Healthcare", i: Activity },
                     { t: "Education", i: BookOpen },
                     { t: "E-commerce", i: ShoppingCart },
                     { t: "IT & SaaS companies", i: Server },
                     { t: "Service-based businesses", i: Briefcase }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <item.i size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{item.t}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Each CRM is designed to match industry-specific needs.</p>
             </div>
          </div>

          {/* --- SECTION 7: WHY NEEDED --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white text-center">Why Your Business Needs a CRM System</h2>
            <p className="text-gray-300 mb-12 text-lg text-center max-w-4xl mx-auto">With SoftwareBazar, your CRM becomes a growth engine.</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
               {[
                  "Increase sales efficiency", "Improve customer retention", 
                  "Reduce manual work", "Get real-time business insights", 
                  "Scale operations smoothly"
               ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-3 p-6 bg-black/40 rounded-2xl border border-white/5 text-center">
                     <CheckCircle2 className="text-green-500" size={32} />
                     <p className="text-xs font-bold uppercase tracking-widest text-gray-400">{item}</p>
                  </div>
               ))}
            </div>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with SoftwareBazar</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re a startup or an enterprise, we build CRMs that grow with you.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Start CRM Project <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default CrmDevelopment;