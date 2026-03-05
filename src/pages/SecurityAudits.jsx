import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Comprehensive icon list verified to prevent ReferenceErrors
import { 
  ShieldCheck, Lock, Server, Globe, Search, CheckCircle2, 
  ArrowRight, Database, Smartphone, AlertTriangle, 
  Activity, FileText, Layout, Users
} from "lucide-react";
import { Link } from "react-router-dom";

const SecurityAuditServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Security Audit Services in Delhi NCR & Noida | SoftwareBazar" 
        description="SoftwareBazar provides professional security audit services in Delhi NCR and Noida to protect your website, applications, and business systems from vulnerabilities." 
        url="security-audit-services" 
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
              Security Audit <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Services in Delhi NCR</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  In today’s digital environment, security is not optional—it’s essential. SoftwareBazar provides professional security audit services in Delhi NCR and Noida to protect your website, applications, and business systems from vulnerabilities, data breaches, and cyber threats.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Our security audits help businesses identify risks, strengthen defenses, and ensure compliance, keeping your digital assets safe and reliable.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Secure My Business <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2070&auto=format&fit=crop" 
                      alt="Cyber Security Audit Scanning" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <ShieldCheck size={16} className="text-primary" /> System Secure
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                            <span className="text-[10px] text-green-500 font-bold uppercase">Passed</span>
                          </div>
                       </div>
                       <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "100%" }}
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
            Trusted Security Audit Company in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              SoftwareBazar is a reliable security audit company in Noida, helping startups, SMEs, and enterprises secure their websites, servers, applications, and internal systems. We use industry-standard tools and best practices to deliver accurate, actionable security insights.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-4">What Is a Security Audit?</h3>
               <p className="text-gray-400 mb-6 text-base">
                  A security audit is a detailed evaluation of your digital systems to identify vulnerabilities, weaknesses, and compliance gaps.
               </p>
               <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                     "Detect security loopholes", "Prevent hacking & data leaks", 
                     "Improve system reliability", "Meet compliance standards", 
                     "Build customer trust"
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
            Why Choose SoftwareBazar for Security Audits?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             We focus on real threats and real solutions, not generic reports.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              "Experienced security audit experts in Noida",
              "Website, application & server security audits",
              "Manual + automated vulnerability testing",
              "Clear reports with fix recommendations",
              "Compliance-ready audit approach",
              "Affordable security audit services Delhi NCR"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>

          {/* --- SECTION 4: OUR SERVICES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Security Audit Services
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Globe size={32} className="text-secondary" /> Website Security Audit
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed mb-4">We scan your website for:</p>
                <div className="grid sm:grid-cols-2 gap-4 pl-12">
                   {["Malware & injected code", "SQL injection & XSS vulnerabilities", "Weak authentication", "Outdated plugins & libraries"].map((li, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                         <div className="w-1.5 h-1.5 bg-primary rounded-full" /> {li}
                      </div>
                   ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Smartphone size={32} className="text-primary" /> Application Security Audit
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our application security audit services in Noida identify flaws in web and mobile applications that hackers exploit.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Server size={32} className="text-secondary" /> Server & Hosting Security Audit
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed mb-4">We review:</p>
                <div className="grid sm:grid-cols-2 gap-4 pl-12">
                   {["Server configurations", "Firewall & access rules", "SSL & encryption setup", "Backup & recovery systems"].map((li, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                         <div className="w-1.5 h-1.5 bg-primary rounded-full" /> {li}
                      </div>
                   ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Database size={32} className="text-primary" /> Business System Security Audit
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">End-to-end audit of internal systems, databases, and integrations to ensure operational security.</p>
              </div>
          </div>

          {/* --- SECTION 5: SEO & AUDIENCE --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">SEO & Performance-Safe Audits</h2>
                <p className="text-gray-300 mb-8 text-lg">Our audits ensure your security fixes do not affect SEO rankings and maintain website performance. Benefits include:</p>
                <div className="space-y-4">
                   {[
                     "Maintain website performance", "Improve website trust signals", 
                     "Support long-term stability", "Do not affect SEO rankings"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Activity size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">For Startups & Enterprises</h2>
                <p className="text-gray-300 mb-8 text-lg">As a leading security audit service provider in Delhi NCR, we work with:</p>
                <div className="space-y-4">
                   {[
                     "Startups protecting early-stage platforms", 
                     "SMEs securing business websites & CRMs", 
                     "Enterprises auditing large-scale systems"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Users size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Our audits are scalable and future-ready.</p>
             </div>
          </div>

          {/* --- SECTION 6: WHY CRITICAL --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white text-center">Why Security Audits Are Critical</h2>
            <p className="text-gray-300 mb-12 text-lg text-center max-w-4xl mx-auto">Without regular security audits, businesses risk data breaches and financial losses.</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
               {[
                  "Data breaches", "Website downtime", "Financial losses", 
                  "Legal & compliance issues", "Loss of customer trust"
               ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-3 p-6 bg-black/40 rounded-2xl border border-white/5 text-center">
                     <AlertTriangle className="text-red-500" size={32} />
                     <p className="text-xs font-bold uppercase tracking-widest text-gray-400">{item}</p>
                  </div>
               ))}
            </div>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Secure Your Business with SoftwareBazar</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re looking for a reliable security audit company in Noida, SoftwareBazar is your partner. We help identify risks and strengthen defenses.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Start Audit <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default SecurityAuditServices;