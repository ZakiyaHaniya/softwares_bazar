import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Added 'Users' to the import list to prevent ReferenceError
import { 
  Monitor, Zap, ShieldCheck, Search, CheckCircle2, 
  ArrowRight, Rocket, Lock, DollarSign, TrendingUp, 
  Layout, Smartphone, Globe, Briefcase, MousePointer2,
  Users 
} from "lucide-react";
import { Link } from "react-router-dom";

const StaticWebsiteDesign = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Static Website Design Services | SoftwareBazar" 
        description="SoftwareBazar offers professional business static website design services in Delhi NCR and Noida for companies seeking speed, security, and simplicity." 
        url="static-website-design" 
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
              Static Website <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Design Services</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  A fast, clean, and professional website is essential for building trust online. SoftwareBazar offers business static website design services in Delhi NCR and Noida that help companies establish a strong digital presence with speed, security, and simplicity.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Our static websites are lightweight, SEO-friendly, cost-effective, and ideal for businesses that need a reliable online identity without complex functionality.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Start My Project <ArrowRight size={18} />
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
                      alt="Fast Loading Static Website Design" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Zap size={16} className="text-primary" /> High Performance
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                            <span className="text-[10px] text-blue-500 font-bold uppercase">Static Load</span>
                          </div>
                       </div>
                       <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "99%" }}
                            transition={{ duration: 1.5, delay: 0.5 }}
                            className="h-full bg-primary rounded-full" 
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
            Trusted Static Website Design Company in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              SoftwareBazar is a reliable static website design company in Noida, delivering high-performance websites for startups, small businesses, professionals, and local brands.
            </p>
            <p className="font-bold text-white text-xl">
              We design static websites that load faster, rank better, and convert visitors into inquiries.
            </p>
          </div>

          {/* --- SECTION 3: DEFINITION & WHY --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">What Is a Business Static Website?</h2>
                <p className="text-gray-400 mb-8 text-lg">A static website consists of fixed, pre-built web pages that display the same content to every user. These websites are:</p>
                <div className="grid grid-cols-2 gap-4">
                   {["Faster to load", "More secure", "Easier to maintain", "SEO-friendly", "Cost-efficient"].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-gray-300 text-sm font-bold uppercase">
                         <div className="w-1.5 h-1.5 bg-primary rounded-full" /> {item}
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-sm text-gray-500 italic">Our static website design services in Delhi NCR are perfect for businesses that want a professional online presence without ongoing technical complexity.</p>
             </div>

             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center lg:text-left">Why Choose SoftwareBazar?</h2>
                <p className="text-gray-400 mb-8 text-base">We combine smart design, SEO best practices, and performance optimization to deliver results. Why businesses choose us:</p>
                <div className="space-y-4">
                   {[
                     "Experienced static website designers in Noida",
                     "Clean, professional UI/UX design",
                     "SEO-optimized static pages",
                     "Mobile-responsive layouts",
                     "Fast loading & secure websites",
                     "Affordable static website design packages"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                         <CheckCircle2 className="text-primary shrink-0" size={20} />
                         <span className="text-gray-300 text-sm font-medium">{text}</span>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          {/* --- SECTION 4: OUR SERVICES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Business Static Website Design Services
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-secondary" /> Custom Static Website Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We create custom static websites tailored to your brand, business goals, and audience.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Smartphone size={32} className="text-primary" /> Responsive Static Website Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our static websites are fully responsive, working seamlessly across mobiles, tablets, and desktops.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Briefcase size={32} className="text-secondary" /> Corporate & Business Static Websites
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Perfect for companies that need a professional business website to showcase services, portfolios, and contact details.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Search size={32} className="text-primary" /> SEO-Friendly Static Website Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed mb-4">We follow on-page SEO best practices including:</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pl-12">
                   {["Optimized headings (H1–H6)", "Clean HTML & CSS", "Fast page speed", "Image optimization", "SEO-friendly URLs"].map((li, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                         <div className="w-1.5 h-1.5 bg-secondary rounded-full" /> {li}
                      </div>
                   ))}
                </div>
              </div>
          </div>

          {/* --- SECTION 5: TARGET AUDIENCE --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
             <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">For Small Businesses & Startups</h2>
             <p className="text-gray-300 mb-8 text-lg">As a leading static website design company in Delhi NCR, we help:</p>
             <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { t: "Startups launch quickly", i: Rocket },
                  { t: "Go online affordably", i: DollarSign },
                  { t: "Build credibility", i: ShieldCheck },
                  { t: "Attract customers", i: Users } // Users is used here
                ].map((item, i) => (
                   <div key={i} className="flex flex-col items-center gap-4 p-6 bg-black/40 border border-white/5 rounded-2xl text-center">
                      <item.i className="text-primary" size={32} />
                      <span className="text-xs font-bold uppercase tracking-widest text-gray-300">{item.t}</span>
                   </div>
                ))}
             </div>
             <p className="mt-8 text-center text-primary font-bold italic">Our static website design services in Noida ensure you get maximum value with minimal cost.</p>
          </div>

          {/* --- SECTION 6: BENEFITS & RELEVANCE --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Benefits of a Static Business Website</h2>
                <div className="space-y-4">
                   {[
                     { t: "Extremely fast loading speed", i: Zap },
                     { t: "High security (no database vulnerabilities)", i: Lock },
                     { t: "Low development & maintenance cost", i: DollarSign },
                     { t: "Mobile-friendly & responsive", i: Smartphone },
                     { t: "SEO-optimized for better rankings", i: TrendingUp }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <item.i size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{item.t}</span>
                      </div>
                   ))}
                </div>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Smart Choice for 2026</h2>
                <p className="text-gray-300 mb-8 text-base">Static websites remain a smart choice for:</p>
                <ul className="space-y-3">
                   {["Business profile websites", "Service-based companies", "Portfolio websites", "Landing-style business pages"].map((li, i) => (
                      <li key={i} className="flex items-center gap-3 text-gray-400 text-sm">
                         <CheckCircle2 size={16} className="text-secondary" /> {li}
                      </li>
                   ))}
                </ul>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-sm">With SoftwareBazar’s static website design services in Noida, you get reliability, speed, and SEO performance.</p>
             </div>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with SoftwareBazar</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re looking for a professional static website design company in Delhi NCR and Noida, SoftwareBazar is here to help.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Start Designing <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default StaticWebsiteDesign;