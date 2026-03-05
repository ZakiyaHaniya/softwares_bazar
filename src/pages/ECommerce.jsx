import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
import { 
  ShoppingCart, ShoppingBag, Store, CreditCard, Truck, 
  Search, CheckCircle2, Zap, ShieldCheck, Smartphone, 
  Lock, ArrowRight, BarChart3, Globe, Layers, Monitor
} from "lucide-react";
import { Link } from "react-router-dom";

const ECommerceDevelopment = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="E-Commerce Development Company | SoftwareBazar" 
        description="SoftwareBazar is a professional e-commerce website development company in Delhi NCR and Noida, delivering secure, scalable, and SEO-friendly e-commerce solutions." 
        url="ecommerce-development" 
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
              E-Commerce Development <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Company</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  The future of business is online, and a powerful e-commerce website is the foundation of digital success. SoftwareBazar is a professional e-commerce website development company in Delhi NCR and Noida, delivering secure, scalable, and SEO-friendly e-commerce solutions for startups, SMEs, and enterprises.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  We build high-performance online stores that are visually appealing, easy to manage, and optimized to convert visitors into customers.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Build My Store <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=2070&auto=format&fit=crop" 
                      alt="Modern E-Commerce Storefront Interface" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <ShoppingCart size={16} className="text-primary" /> Cart Optimization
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

          {/* --- SECTION 2: PROFESSIONAL SERVICES --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Professional E-Commerce Development Services in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              At SoftwareBazar, we provide custom e-commerce website development services in Noida, tailored to your business model and target audience. From simple online stores to complex multi-vendor marketplaces, our expert developers deliver future-ready e-commerce platforms.
            </p>
            <p className="font-bold text-white text-xl">
              As a trusted e-commerce development company in Delhi NCR, we focus on usability, performance, and sales growth.
            </p>
          </div>

          {/* --- SECTION 3: WHY CHOOSE US --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar for E-Commerce Website Development?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             Choosing the right e-commerce development partner directly impacts your revenue. Here’s why businesses trust SoftwareBazar:
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-20">
            {[
              "Experienced e-commerce developers in Noida & Delhi NCR",
              "Custom & scalable e-commerce solutions",
              "Mobile-friendly & responsive store design",
              "SEO-optimized e-commerce architecture",
              "Secure payment gateway integration",
              "Fast loading & high-performance websites",
              "Affordable e-commerce development packages",
              "Ongoing support & maintenance"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 font-black uppercase tracking-widest text-sm mb-24">
            We don’t just build stores—we build conversion-focused e-commerce experiences.
          </p>

          {/* --- SECTION 4: SERVICE CATEGORIES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our E-Commerce Website Development Services
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <ShoppingBag size={32} className="text-secondary" /> Custom E-Commerce Website Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We develop custom e-commerce websites in Noida with unique design, flexible features, and seamless user experience.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Monitor size={32} className="text-primary" /> E-Commerce Website Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our e-commerce web design services in Delhi NCR focus on intuitive navigation, engaging layouts, and optimized checkout flows.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layers size={32} className="text-secondary" /> E-Commerce Platform Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We work with modern technologies to build secure, scalable e-commerce platforms suited for startups and enterprises.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Store size={32} className="text-primary" /> Multi-Vendor E-Commerce Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Launch a multi-vendor e-commerce website where multiple sellers can manage products, orders, and commissions from a single platform.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <CreditCard size={32} className="text-secondary" /> Payment Gateway & Shipping Integration
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We integrate secure payment gateways, shipping APIs, tax systems, and inventory management for smooth operations.</p>
              </div>
          </div>

          {/* --- SECTION 5: SEO & SECURITY --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">SEO-Friendly E-Commerce That Ranks</h2>
                <p className="text-gray-300 mb-8 text-lg">SEO is critical for e-commerce success. Our SEO-optimized services in Delhi NCR include:</p>
                <div className="space-y-4">
                   {[
                     "SEO-friendly product & category pages", "Optimized URL structure", 
                     "Fast page loading speed", "Mobile-first design", 
                     "Schema-ready architecture", "Optimized images & metadata"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Search size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">This helps your online store rank higher on Google and attract organic buyers.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Secure & Scalable E-Commerce Solutions</h2>
                <p className="text-gray-300 mb-8 text-lg">Security and scalability are non-negotiable for online stores. Our services in Noida include:</p>
                <div className="space-y-4">
                   {[
                     "Secure checkout & SSL integration", "Data protection & secure authentication", 
                     "Scalable architecture for high traffic", "Regular security updates"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Lock size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Your store remains safe, fast, and reliable—even during peak sales.</p>
             </div>
          </div>

          {/* --- SECTION 6: AFFORDABILITY & TARGET --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white text-center">Affordable E-Commerce Website Development in Noida</h2>
            <p className="text-gray-300 mb-8 text-lg text-center">We offer cost-effective e-commerce website development services in Delhi NCR with flexible pricing models.</p>
            
            <div className="flex flex-wrap justify-center gap-4 mb-12">
               {["Startups", "Small & Medium Businesses", "Growing Enterprises"].map((tag, i) => (
                  <span key={i} className="px-6 py-2 bg-black border border-white/10 rounded-full text-sm font-bold uppercase tracking-widest text-secondary">{tag}</span>
               ))}
            </div>

            <div className="grid md:grid-cols-2 gap-8 pt-12 border-t border-white/10">
               <div>
                  <h3 className="text-xl font-bold text-white uppercase mb-4">Essential Growth Factors</h3>
                  <ul className="space-y-3">
                     {[
                        "Reach a wider audience", "Increase online sales", 
                        "Improve customer experience", "Build brand credibility",
                        "Scale your business digitally"
                     ].map((li, i) => (
                        <li key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                           <Zap size={14} className="text-primary" /> {li}
                        </li>
                     ))}
                  </ul>
               </div>
               <div className="bg-black/40 p-6 rounded-2xl border border-white/5 flex items-center">
                  <p className="text-gray-300 text-base leading-relaxed italic">
                     "With SoftwareBazar’s e-commerce development services in Noida, you get a platform built for growth."
                  </p>
               </div>
            </div>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Start Your E-Commerce Project with SoftwareBazar</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re looking for a reliable e-commerce website development company in Delhi NCR and Noida, SoftwareBazar is your ideal partner.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Launch My Store <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default ECommerceDevelopment;