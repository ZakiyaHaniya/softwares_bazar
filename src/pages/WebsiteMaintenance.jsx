import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
import { 
  Settings, ShieldCheck, Zap, Database, Wrench, 
  Search, CheckCircle2, ArrowRight, Layers, 
  RefreshCw, Server, AlertTriangle 
} from "lucide-react";
import { Link } from "react-router-dom";

const WebsiteMaintenance = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Website Maintenance Services in Noida | SoftwareBazar" 
        description="SoftwareBazar is a professional website maintenance company in Delhi NCR and Noida, offering complete website maintenance, security, and support services." 
        url="website-maintenance-services" 
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Poppins']">
        
        {/* --- MAIN CONTENT START --- */}
        {/* REDUCED GAP: Changed pt-12 to pt-6 */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-24">
          
          {/* --- HERO SECTION --- */}
          <div className="mb-24">
            
            {/* 1. Centered Heading (Single Line on Desktop) */}
            <motion.h1 
              initial={{ opacity: 0, y: -20 }} 
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              // REDUCED GAP: Changed mb-16 to mb-8
              className="text-3xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight text-center"
            >
              Website Maintenance <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Services</span>
            </motion.h1>

            {/* 2. Split Layout for Content & Image */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              
              {/* Left Column: Text Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  A website is not a one-time project—it requires regular updates, security checks, and performance monitoring to stay fast, secure, and reliable. SoftwareBazar is a professional website maintenance company in Delhi NCR and Noida, offering complete website maintenance and support services for businesses of all sizes.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  We ensure your website remains up-to-date, secure, SEO-friendly, and fully functional, so you can focus on growing your business while we handle the technical side.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Get Support <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=2069&auto=format&fit=crop" 
                      alt="Website Maintenance and Coding" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    
                    {/* Dark Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    {/* Floating UI Badge */}
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Settings size={16} className="text-primary" /> System Status
                          </div>
                          <div className="flex gap-2">
                             <div className="px-2 py-0.5 rounded-full bg-green-500/20 text-green-500 text-[10px] font-bold uppercase">All Systems Operational</div>
                          </div>
                       </div>
                       {/* Status Bars */}
                       <div className="space-y-2">
                          <div className="h-1.5 w-full bg-gray-700 rounded-full overflow-hidden">
                             <motion.div initial={{ width: 0 }} whileInView={{ width: "98%" }} transition={{ duration: 1 }} className="h-full bg-green-500 rounded-full" />
                          </div>
                          <div className="h-1.5 w-full bg-gray-700 rounded-full overflow-hidden">
                             <motion.div initial={{ width: 0 }} whileInView={{ width: "95%" }} transition={{ duration: 1.2 }} className="h-full bg-primary rounded-full" />
                          </div>
                       </div>
                    </div>
                 </div>

                 {/* Decorative Glow */}
                 <div className="absolute -inset-6 bg-primary/20 blur-3xl -z-10 rounded-full opacity-40 animate-pulse" />
              </motion.div>
            </div>
          </div>
          
           {/* Rest of the sections remain identical to your previous request */}
           {/* ... (Existing code for Services, SEO, CTA) ... */}
           <div className="w-full h-px bg-white/10 mb-20" />

          {/* Section 1: Trusted Company */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Trusted Website Maintenance Company in Delhi NCR & Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              At SoftwareBazar, we provide reliable website maintenance services in Noida for business websites, corporate portals, eCommerce stores, and custom web applications. Our expert team proactively monitors your website to prevent issues before they impact performance or user experience.
            </p>
            <p className="font-bold text-white text-xl">
              As a trusted website maintenance service provider in Delhi NCR, we help businesses reduce downtime, improve speed, and maintain consistent online performance.
            </p>
          </div>

          {/* Section 2: Why Choose Us */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar for Website Maintenance Services?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             Choosing the right website maintenance partner is crucial for long-term digital success. Here’s why businesses trust SoftwareBazar:
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-20">
            {[
              "Experienced website maintenance experts in Noida",
              "Regular website updates & bug fixes",
              "24/7 website monitoring & support",
              "SEO-friendly maintenance practices",
              "Website speed & performance optimization",
              "Strong security & malware protection",
              "Affordable website maintenance packages",
              "Dedicated technical support"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 font-black uppercase tracking-widest text-sm mb-24">
            We don’t just maintain websites—we protect your digital presence.
          </p>

          {/* Section 3: Our Services */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Website Maintenance Services in Noida & Delhi NCR
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <RefreshCw size={32} className="text-secondary" /> Regular Website Updates
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed mb-4">We keep your website updated with:</p>
                <div className="grid sm:grid-cols-2 gap-4 pl-12">
                   {["Content updates", "Image & banner changes", "Plugin & theme updates", "Feature enhancements"].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                         <div className="w-1.5 h-1.5 bg-secondary rounded-full" /> {item}
                      </div>
                   ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <ShieldCheck size={32} className="text-primary" /> Security & Malware Protection
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed mb-4">Our website security maintenance services in Delhi NCR include:</p>
                <div className="grid sm:grid-cols-2 gap-4 pl-12">
                   {["Malware scanning & removal", "Firewall setup", "SSL monitoring", "Regular security patches"].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                         <div className="w-1.5 h-1.5 bg-primary rounded-full" /> {item}
                      </div>
                   ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Zap size={32} className="text-secondary" /> Website Performance Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed mb-4">Slow websites lose customers. We optimize:</p>
                <div className="grid sm:grid-cols-2 gap-4 pl-12">
                   {["Page loading speed", "Core Web Vitals", "Server performance", "Image & code optimization"].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                         <div className="w-1.5 h-1.5 bg-secondary rounded-full" /> {item}
                      </div>
                   ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Database size={32} className="text-primary" /> Backup & Recovery Services
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We perform regular website backups and ensure quick recovery in case of data loss or technical issues.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Wrench size={32} className="text-secondary" /> Bug Fixing & Technical Support
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed mb-4">Our team provides fast resolution for:</p>
                <div className="grid sm:grid-cols-2 gap-4 pl-12">
                   {["Broken links", "Form errors", "Display & layout issues", "Functionality bugs"].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                         <div className="w-1.5 h-1.5 bg-primary rounded-full" /> {item}
                      </div>
                   ))}
                </div>
              </div>
          </div>

          {/* Section 4: SEO Integration */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
             <div className="flex flex-col md:flex-row gap-12 items-center">
                <div className="flex-1">
                   <h2 className="text-2xl md:text-3xl font-black uppercase mb-6 text-white">SEO-Friendly Website Maintenance Services</h2>
                   <p className="text-gray-300 mb-6 text-lg">At SoftwareBazar, SEO is a core part of our website maintenance process. Our SEO-optimized website maintenance services in Noida include:</p>
                   <ul className="space-y-3 mb-8">
                      {[
                        "Monitoring website health & crawl errors", 
                        "Fixing broken links & redirects", 
                        "Optimizing page speed", 
                        "Maintaining SEO-friendly structure",
                        "Ensuring mobile responsiveness"
                      ].map((li, i) => (
                         <li key={i} className="flex items-center gap-3 text-gray-400 text-base">
                            <Search size={18} className="text-primary" /> {li}
                         </li>
                      ))}
                   </ul>
                   <p className="text-primary font-bold italic border-l-4 border-primary pl-4">This helps your website maintain and improve Google rankings over time.</p>
                </div>
                <div className="hidden md:block">
                   <Server size={120} className="text-white/5" />
                </div>
             </div>
          </div>

          {/* Section 5: Affordable Packages */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Affordable Website Maintenance Packages in Noida</h2>
                <p className="text-gray-300 mb-8 text-lg">We offer cost-effective website maintenance services in Delhi NCR with flexible plans based on your business needs.</p>
                <div className="space-y-4">
                   {[
                     "Monthly website updates", "Security monitoring", 
                     "Performance optimization", "Technical support", 
                     "Regular reporting"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Layers size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
             </div>

             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Why Website Maintenance Is Important</h2>
                <p className="text-gray-300 mb-8 text-lg">Regular website maintenance ensures:</p>
                <div className="space-y-4">
                   {[
                     "Improved website security", "Better user experience", 
                     "Faster loading speed", "Higher search engine rankings", 
                     "Reduced downtime", "Long-term cost savings"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <AlertTriangle size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold italic">With SoftwareBazar’s website maintenance services in Noida, your website stays competitive and reliable.</p>
             </div>
          </div>

          {/* FINAL CTA */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with SoftwareBazar Website Maintenance Services</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re looking for a professional website maintenance company in Delhi NCR and Noida, SoftwareBazar is your trusted partner. We provide complete website care, ongoing support, and peace of mind.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Get Started <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default WebsiteMaintenance;