import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
import { 
  Rocket, Zap, Target, ShieldCheck, Smartphone, 
  Search, CheckCircle2, ArrowRight, BarChart3, 
  Layers, Monitor, Layout, Globe, Users
} from "lucide-react";
import { Link } from "react-router-dom";

const StartupWebsiteDevelopment = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Startup Website Development | SoftwareBazar" 
        description="SoftwareBazar is a trusted startup website development company in Delhi NCR and Noida, delivering scalable, SEO-friendly, and conversion-focused websites." 
        url="startup-website-design" 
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
              Startup Website <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Development</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  For startups, a website is more than just an online presence—it’s your brand identity, growth engine, and sales platform. SoftwareBazar is a trusted startup website development company in Delhi NCR and Noida, delivering scalable, SEO-friendly, and conversion-focused websites designed specifically for startups and new businesses.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  We help startups launch fast, professional, and future-ready websites that support funding goals, customer acquisition, and rapid growth.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Launch Your Startup <ArrowRight size={18} />
                </Link>
              </div>

              <motion.div 
                 initial={{ opacity: 0, x: 30 }} 
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="relative"
              >
                 <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                    <img 
                      src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=2070&auto=format&fit=crop" 
                      alt="Startup Growth and Innovation" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Rocket size={16} className="text-primary" /> Growth Engine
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

          {/* --- SECTION 2: PROFESSIONAL SERVICES --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Professional Startup Website Development Services in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              At SoftwareBazar, we specialize in startup website development in Noida, creating websites that are lightweight, flexible, and easy to scale. Whether you’re a tech startup, D2C brand, SaaS company, or service-based startup, our expert team understands the unique challenges startups face.
            </p>
            <p className="font-bold text-white text-xl">
              As a reliable startup website development company in Delhi NCR, we focus on speed, performance, and ROI from day one.
            </p>
          </div>

          {/* --- SECTION 3: WHY CHOOSE US --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar for Startup Website Development?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             Startups need agility, affordability, and performance. Here’s why SoftwareBazar is the right partner:
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              "Experienced startup website developers in Noida",
              "Fast website launch timelines",
              "SEO-optimized website architecture",
              "Mobile-first & responsive design",
              "Scalable structure for future growth",
              "Affordable startup-friendly pricing",
              "Ongoing support & maintenance"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 font-black uppercase tracking-widest text-sm mb-24">
            We don’t just build websites—we help startups launch stronger and scale faster.
          </p>

          {/* --- SECTION 4: SERVICE CATEGORIES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Startup Website Development Services
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Monitor size={32} className="text-secondary" /> Custom Startup Website Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We design and develop custom startup websites in Noida tailored to your business model, audience, and goals.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Zap size={32} className="text-primary" /> MVP Website Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Launch quickly with MVP website development to test your idea, attract early users, and iterate fast.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-secondary" /> Startup Website Design & UI/UX
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our startup web design services in Delhi NCR focus on clarity, storytelling, and user experience to build trust and engagement.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Search size={32} className="text-primary" /> SEO-Friendly Startup Websites
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Every startup website we build is SEO-ready, helping you rank faster for relevant keywords and attract organic traffic.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <BarChart3 size={32} className="text-secondary" /> Website Scaling & Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">As your startup grows, we optimize your website for performance, security, and scalability.</p>
              </div>
          </div>

          {/* --- SECTION 5: SEO & AFFORDABILITY --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">SEO-Optimized Startup Growth</h2>
                <p className="text-gray-300 mb-8 text-lg">SEO is crucial for startups with limited marketing budgets. Our SEO-friendly startup services in Noida include:</p>
                <div className="space-y-4">
                   {[
                     "Clean & structured code", "SEO-friendly URLs", 
                     "Optimized page speed", "Mobile-first approach", 
                     "Editable meta tags", "Schema-ready structure"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Search size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">This ensures your startup website is search-engine friendly from day one.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Affordable Startup Development</h2>
                <p className="text-gray-300 mb-8 text-lg">We understand startup budgets. That’s why we offer cost-effective startup website development services in Delhi NCR with flexible pricing options.</p>
                <div className="space-y-4">
                   {[
                     "Custom design & development", "SEO-ready structure", 
                     "Secure & scalable setup", "Ongoing technical support"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <CheckCircle2 size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          {/* --- SECTION 6: STRATEGIC IMPORTANCE --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white text-center">Why a Professional Website Is Critical for Success</h2>
            <p className="text-gray-300 mb-12 text-lg text-center max-w-4xl mx-auto">A professionally developed startup website helps you build credibility, attract funding, and scale with confidence.</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
               {[
                  { t: "Build Credibility", i: ShieldCheck },
                  { t: "Attract Investors", i: Users },
                  { t: "Acquire Customers", i: Target },
                  { t: "Brand Visibility", i: Globe },
                  { t: "Scale Faster", i: BarChart3 }
               ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-3 p-6 bg-black/40 rounded-2xl border border-white/5 text-center">
                     <item.i className="text-primary" size={32} />
                     <p className="text-xs font-bold uppercase tracking-widest text-gray-300">{item.t}</p>
                  </div>
               ))}
            </div>
            <p className="mt-10 text-center text-gray-400 font-medium italic">"With SoftwareBazar’s startup website development services in Noida, you get a website built for growth."</p>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Launch Your Startup Website with SoftwareBazar</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re looking for a reliable startup website development company in Delhi NCR and Noida, SoftwareBazar is your trusted technology partner. We build fast, scalable, and SEO-optimized startup websites that support your vision.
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

export default StartupWebsiteDevelopment;