import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Comprehensive icon list verified to prevent ReferenceErrors
import { 
  Code, Layout, RefreshCw, Zap, ShieldCheck, Search, 
  CheckCircle2, ArrowRight, Globe, Users, Briefcase, 
  TrendingUp, Lock, Rocket, BarChart3, Cpu
} from "lucide-react";
import { Link } from "react-router-dom";

const CustomWebsiteDevelopment = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Custom Website Development Company in Delhi | SoftwareBazar" 
        description="SoftwareBazar offers custom website development services in Delhi NCR and Noida designed to match your exact business goals, audience, and workflow." 
        url="custom-website-development" 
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
              Custom Website <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Development Services</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Every business is different—and your website should be too. At SoftwareBazar, we offer custom website development services in Delhi NCR and Noida designed to match your exact business goals, audience, and workflow.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  We don’t use cookie-cutter templates. We build powerful, scalable, and SEO-friendly custom websites that drive real results.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Build My Custom Site <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2064&auto=format&fit=crop" 
                      alt="Custom Web Development Code" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Code size={16} className="text-primary" /> Tailor-Made Code
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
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

          {/* --- SECTION 2: BEST SERVICES --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Best Custom Website Development Services in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              As a leading custom website development company in Noida, SoftwareBazar delivers tailor-made web solutions that give you complete control, flexibility, and performance.
            </p>
            <p className="font-bold text-white text-xl">
              From startups to large enterprises, our custom websites are built to grow with your business.
            </p>
          </div>

          {/* --- SECTION 3: WHAT IS & WHY CHOOSE --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">What Is Custom Website Development?</h2>
                <div className="space-y-4">
                   {[
                     { t: "From scratch (no pre-made themes)", i: Code },
                     { t: "Based on your business logic", i: Briefcase },
                     { t: "With unique design & functionality", i: Layout },
                     { t: "Scalable for future expansion", i: TrendingUp }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <item.i size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{item.t}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-sm text-gray-500 italic">Our custom website development services in Delhi NCR ensure your website stands out and performs better.</p>
             </div>

             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Why Choose SoftwareBazar?</h2>
                <p className="text-gray-400 mb-8 text-base">We combine strategy, design, and technology to deliver exceptional websites. Why clients trust us:</p>
                <div className="grid grid-cols-1 gap-4">
                   {[
                     "Expert custom website developers in Noida",
                     "100% tailor-made design & features",
                     "Clean, secure & scalable code",
                     "SEO-friendly architecture",
                     "Fast loading & mobile responsiveness",
                     "Easy future upgrades"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-white/5 border border-white/5 rounded-xl hover:border-primary/30 transition-colors">
                         <CheckCircle2 className="text-secondary shrink-0" size={18} />
                         <span className="text-gray-300 text-sm font-medium">{text}</span>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          {/* --- SECTION 4: OUR SERVICES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Custom Website Development Solutions
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Briefcase size={32} className="text-secondary" /> Business Website Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Professional, conversion-focused websites built specifically for your brand.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Cpu size={32} className="text-primary" /> Custom Web Application Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Advanced web applications with complex functionality and user roles.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-secondary" /> CMS-Based Custom Websites
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Custom CMS solutions for easy content management and control.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <RefreshCw size={32} className="text-primary" /> Custom Website Redesign
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Revamp existing websites with modern design and better performance.</p>
              </div>
          </div>

          {/* --- SECTION 5: SEO & INDUSTRIES --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">SEO-Ready Development</h2>
                <p className="text-gray-300 mb-8 text-lg">Our custom website development services in Noida follow SEO best practices:</p>
                <div className="space-y-4">
                   {[
                     "Optimized site structure", "Clean URLs & fast performance", 
                     "Mobile-first development", "Secure HTTPS integration", 
                     "Schema-ready code"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Search size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">This helps your website rank higher on Google and attract quality traffic.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Custom Websites for Every Industry</h2>
                <p className="text-gray-300 mb-8 text-lg">We develop custom websites for:</p>
                <div className="grid grid-cols-2 gap-4">
                   {[
                     "Startups", "Small & medium businesses", 
                     "Corporate enterprises", "IT & SaaS companies", 
                     "Service-based businesses"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Users size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Each project is designed to meet industry-specific requirements.</p>
             </div>
          </div>

          {/* --- SECTION 6: IMPORTANCE --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white text-center">Why Custom Website Development Matters</h2>
            <p className="text-gray-300 mb-12 text-lg text-center max-w-4xl mx-auto">A custom website helps you stand out, improve performance, and scale without limitations.</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
               {[
                  { t: "Stand out from competitors", i: Rocket },
                  { t: "Improve performance & security", i: ShieldCheck },
                  { t: "Scale without limitations", i: TrendingUp },
                  { t: "Deliver better user experience", i: Users },
                  { t: "Convert visitors into leads", i: BarChart3 }
               ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-3 p-6 bg-black/40 rounded-2xl border border-white/5 text-center">
                     <item.i className="text-primary" size={32} />
                     <p className="text-xs font-bold uppercase tracking-widest text-gray-400">{item.t}</p>
                  </div>
               ))}
            </div>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Start Your Custom Website Project Today</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              Looking for a professional custom website development company in Noida or Delhi NCR? SoftwareBazar delivers high-performance, tailor-made web solutions.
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

export default CustomWebsiteDevelopment;