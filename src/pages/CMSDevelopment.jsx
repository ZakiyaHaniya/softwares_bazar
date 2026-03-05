import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Comprehensive icon list verified to prevent ReferenceErrors
import { 
  FileText, Layout, Edit, TrendingUp, BarChart3, 
  ShieldCheck, Lock, Search, Settings, Sliders, 
  Users, Zap, Globe, Layers, CheckCircle2, 
  ArrowRight, Database, Monitor, AlertTriangle
} from "lucide-react";
import { Link } from "react-router-dom";

const CmsDevelopment = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Custom Business CMS Development Services | SoftwareBazar" 
        description="SoftwareBazar offers custom business CMS development services in Delhi NCR and Noida to help businesses manage, update, and scale their digital content with ease." 
        url="custom-cms-development" 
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
              Custom Business CMS <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Development Services</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Managing website content shouldn’t require technical skills or constant developer support. SoftwareBazar offers custom business CMS development services in Delhi NCR and Noida that empower businesses to manage, update, and scale their digital content with ease.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Our CMS solutions are secure, scalable, SEO-friendly, and tailored to your business needs—giving you full control over your website and digital assets.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Build My CMS <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=2070&auto=format&fit=crop" 
                      alt="CMS Content Management Dashboard" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Edit size={16} className="text-primary" /> Content Control
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                          </div>
                       </div>
                       <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "95%" }}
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
            Leading CMS Development Company in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              SoftwareBazar is a trusted CMS development company in Noida, helping startups, SMEs, and enterprises build flexible content management systems that simplify operations and support long-term growth.
            </p>
            <p className="font-bold text-white text-xl">
              Whether you need a custom CMS, WordPress CMS, or enterprise-level CMS solution, we deliver platforms that are intuitive, fast, and future-ready.
            </p>
          </div>

          {/* --- SECTION 3: WHAT IS CMS --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
             <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">What Is Business CMS Development?</h2>
             <p className="text-gray-400 mb-8 text-lg text-center max-w-4xl mx-auto">
                Business CMS (Content Management System) development involves creating a platform that allows you to manage website content without coding knowledge. With our services, businesses can:
             </p>
             <div className="grid md:grid-cols-3 gap-6">
                {[
                  { t: "Update content easily", i: Edit },
                  { t: "Manage multiple users", i: Users },
                  { t: "Improve SEO performance", i: Search },
                  { t: "Scale content across pages", i: Layers },
                  { t: "Maintain brand consistency", i: Layout }
                ].map((item, i) => (
                   <div key={i} className="flex flex-col items-center gap-4 p-6 bg-black/40 border border-white/5 rounded-2xl text-center">
                      <item.i className="text-primary" size={28} />
                      <span className="text-sm font-bold uppercase tracking-widest text-gray-300">{item.t}</span>
                   </div>
                ))}
             </div>
          </div>

          {/* --- SECTION 4: WHY CHOOSE US --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar for CMS Development?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             We focus on usability, performance, and scalability—not just design.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              "Experienced CMS developers in Noida",
              "Fully customized CMS solutions",
              "SEO-optimized CMS architecture",
              "Secure & role-based access",
              "Scalable for future expansion",
              "Affordable CMS development in Delhi NCR"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>

          {/* --- SECTION 5: OUR SERVICES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Business CMS Development Services
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Sliders size={32} className="text-secondary" /> Custom CMS Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We build tailor-made CMS platforms designed around your workflow, business goals, and content structure.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-primary" /> WordPress CMS Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our WordPress CMS development services in Noida deliver easy-to-manage, SEO-friendly websites with custom themes and plugins.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Database size={32} className="text-secondary" /> Enterprise CMS Solutions
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We develop enterprise-grade CMS systems with advanced features, integrations, and high-level security.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Globe size={32} className="text-primary" /> CMS Integration Services
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We integrate CMS platforms with CRM, ERP, payment gateways, marketing tools, and third-party APIs.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Settings size={32} className="text-secondary" /> CMS Maintenance & Support
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Ongoing CMS updates, performance optimization, security patches, and technical support to keep your system running smoothly.</p>
              </div>
          </div>

          {/* --- SECTION 6: SEO & AUDIENCE --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">SEO-Friendly CMS for Growth</h2>
                <p className="text-gray-300 mb-8 text-lg">Our CMS platforms are built with SEO best practices, including:</p>
                <div className="space-y-4">
                   {[
                     "SEO-friendly URLs", "Custom meta tags", 
                     "Optimized page speed", "Clean code structure", 
                     "Easy content optimization"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Search size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">This helps your website rank higher for local keywords in Delhi NCR and Noida.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">For Startups, SMEs & Enterprises</h2>
                <p className="text-gray-300 mb-8 text-lg">As a leading business CMS development company in Delhi NCR, we serve:</p>
                <div className="space-y-4">
                   {[
                     "Startups launching their first CMS-powered website", 
                     "SMEs upgrading from static or outdated platforms", 
                     "Enterprises managing large-scale content systems"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Users size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Our CMS solutions grow as your business grows.</p>
             </div>
          </div>

          {/* --- SECTION 7: WHY NEEDED --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white text-center">Why Your Business Needs a Custom CMS</h2>
            <p className="text-gray-300 mb-12 text-lg text-center max-w-4xl mx-auto">With SoftwareBazar’s CMS development services in Noida, you gain speed, flexibility, and complete control over your digital content.</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
               {[
                  { t: "Dependency on developers", i: Users },
                  { t: "Slow content updates", i: AlertTriangle },
                  { t: "Poor SEO control", i: Search },
                  { t: "Limited scalability", i: BarChart3 }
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
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Partner with SoftwareBazar for CMS Development</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re looking for a reliable CMS development company in Delhi NCR and Noida, SoftwareBazar is your ideal technology partner.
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

export default CmsDevelopment;