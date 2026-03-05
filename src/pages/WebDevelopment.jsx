import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Comprehensive icon list verified to prevent ReferenceErrors
import { 
  Code, Layout, ShoppingCart, Globe, Zap, ShieldCheck, 
  Search, CheckCircle2, ArrowRight, Users, BarChart3, 
  Monitor, Smartphone, Briefcase, Layers, Server
} from "lucide-react";
import { Link } from "react-router-dom";

const WebDevelopment = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Web Development Solutions | SoftwareBazar" 
        description="SoftwareBazar delivers professional web development services in Delhi NCR and Noida to help businesses build fast, secure, scalable, and result-driven websites." 
        url="web-development-solutions" 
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
              Web Development <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Solutions</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Your website is more than just an online presence—it’s a powerful business tool. SoftwareBazar delivers professional web development services in Delhi NCR and Noida that help businesses build fast, secure, scalable, and result-driven websites.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  From simple business websites to complex web applications, we create custom web solutions designed to grow with your business.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Build My Website <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop" 
                      alt="Professional Web Development Code" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Code size={16} className="text-primary" /> Clean Codebase
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                          </div>
                       </div>
                       <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "96%" }}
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
            Leading Web Development Company in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              SoftwareBazar is a trusted web development company in Noida, working with startups, SMEs, and enterprises across industries. Our expert developers combine clean code, modern frameworks, and performance optimization to deliver websites that perform flawlessly.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-4">What Is Professional Web Development?</h3>
               <p className="text-gray-400 mb-6 text-base">
                  Web development involves building functional, interactive, and secure websites that deliver a smooth user experience.
               </p>
               <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                     "Custom functionality", "Scalable architecture", 
                     "Secure development practices", "SEO-friendly structure", 
                     "High performance & speed"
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
            Why Choose SoftwareBazar for Web Development?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             We focus on business goals first, technology second. Why businesses trust SoftwareBazar:
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              "Experienced web developers in Noida",
              "Custom-built solutions (no templates)",
              "SEO-optimized & performance-focused",
              "Secure and scalable codebase",
              "Mobile-friendly & responsive websites",
              "Affordable web development packages"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>

          {/* --- SECTION 4: OUR SERVICES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Web Development Services
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Code size={32} className="text-secondary" /> Custom Website Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We build custom websites tailored to your brand, business logic, and future growth plans.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Briefcase size={32} className="text-primary" /> Business Website Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Professional websites designed to generate leads, build trust, and support business growth.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-secondary" /> CMS & Dynamic Website Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Flexible content-driven websites with easy management and scalability.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <ShoppingCart size={32} className="text-primary" /> E-commerce Web Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Secure, fast, and conversion-optimized online stores with payment and inventory integration.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layers size={32} className="text-secondary" /> Web Application Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Advanced web applications built for performance, security, and scalability.</p>
              </div>
          </div>

          {/* --- SECTION 5: SEO & AUDIENCE --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">SEO-Friendly & High-Performance</h2>
                <p className="text-gray-300 mb-8 text-lg">All development follows SEO best practices to improve Google rankings. Our services include:</p>
                <div className="space-y-4">
                   {[
                     "Clean & optimized code", "Fast loading speed", 
                     "Mobile-first development", "Proper URL & page structure", 
                     "Secure hosting compatibility"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Search size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">For Startups & Enterprises</h2>
                <p className="text-gray-300 mb-8 text-lg">As a leading web development company in Delhi NCR, we help:</p>
                <div className="space-y-4">
                   {[
                     "Startups launch scalable platforms", 
                     "SMEs upgrade outdated websites", 
                     "Enterprises build complex systems"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Users size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Our solutions are future-ready and flexible.</p>
             </div>
          </div>

          {/* --- SECTION 6: WHY MATTERS --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white text-center">Why Professional Web Development Matters</h2>
            <p className="text-gray-300 mb-12 text-lg text-center max-w-4xl mx-auto">With SoftwareBazar’s web development services in Noida, your website becomes a powerful business asset.</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
               {[
                  { t: "Slow speed", i: Zap },
                  { t: "Poor user experience", i: Monitor },
                  { t: "Security risks", i: ShieldCheck },
                  { t: "Low search rankings", i: BarChart3 }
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
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with SoftwareBazar</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re looking for a reliable web development company in Noida, SoftwareBazar is your ideal technology partner.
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

export default WebDevelopment;