import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
import { 
  ShoppingBag, Users, Store, CheckCircle2, 
  ArrowRight, ShieldCheck, BarChart3, Search, Lock 
} from "lucide-react";
import { Link } from "react-router-dom";

const MultiVendor = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Multi-Vendor Website Development Company in Delhi | SoftwareBazar" 
        description="SoftwareBazar is a trusted multi-vendor website development company in Delhi NCR and Noida, offering secure, scalable, and SEO-friendly multi-vendor website solutions." 
        url="multi-vendor-website-development" 
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Montserrat']">
        
        {/* --- MAIN CONTENT START --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-24">
          
          {/* --- HERO SECTION --- */}
          <div className="mb-24">
            
            {/* Centered Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: -20 }} 
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight text-center"
            >
              Multi-Vendor Website <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Development Company</span>
            </motion.h1>

            {/* Split Layout */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              
              {/* Left Column: Text Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  In today’s competitive digital marketplace, businesses need scalable platforms that allow multiple sellers to operate under one system. SoftwareBazar is a trusted multi-vendor website development company in Delhi NCR and Noida, offering secure, scalable, and SEO-friendly multi-vendor website solutions for startups, enterprises, and growing marketplaces.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  We build custom multi-vendor websites that allow vendors to register, manage products, process orders, and track earnings—all from a single, powerful dashboard.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Start Marketplace <ArrowRight size={18} />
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
                    {/* FIXED: Replaced broken image with a reliable dashboard analytics image */}
                    <img 
                      src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" 
                      alt="Multi-Vendor Marketplace Dashboard" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    
                    {/* Dark Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    {/* Floating UI Badge */}
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Store size={16} className="text-primary" /> Vendor Portal
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                          </div>
                       </div>
                       {/* Sales Chart Mockup */}
                       <div className="flex items-end gap-1 h-8 w-full">
                          {[40, 70, 45, 90, 65, 85, 100].map((h, i) => (
                             <motion.div 
                                key={i}
                                initial={{ height: 0 }}
                                whileInView={{ height: `${h}%` }}
                                transition={{ duration: 0.8, delay: i * 0.1 }}
                                className="flex-1 bg-secondary/80 rounded-t-sm"
                             />
                          ))}
                       </div>
                    </div>
                 </div>

                 {/* Decorative Glow */}
                 <div className="absolute -inset-6 bg-primary/20 blur-3xl -z-10 rounded-full opacity-40 animate-pulse" />
              </motion.div>
            </div>
          </div>
          
          <div className="w-full h-px bg-white/10 mb-20" />

          {/* Section 1: Professional Services */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Professional Multi-Vendor Website Development Services in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              At SoftwareBazar, we design and develop feature-rich multi-vendor platforms tailored to your business model. Whether you want to launch a B2B, B2C, or service-based marketplace, our expert developers in Noida deliver high-performance and future-ready solutions.
            </p>
            <p className="font-bold text-white text-xl">
              Our goal is to help you build a marketplace that is easy to manage, user-friendly, and optimized for conversions.
            </p>
          </div>

          {/* Section 2: Why Choose Us */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar for Multi-Vendor Website Development?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             As a leading multi-vendor website development company in Delhi NCR, we focus on performance, security, and scalability.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-20">
            {[
              "Experienced multi-vendor website developers in Noida",
              "Custom-built marketplace solutions",
              "SEO-optimized & mobile-friendly design",
              "Secure payment gateway integration",
              "Vendor & admin dashboard development",
              "Fast loading & high performance",
              "Affordable multi-vendor website development packages",
              "Ongoing support & maintenance"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 font-black uppercase tracking-widest text-sm mb-24">
            We don’t use one-size-fits-all templates—every marketplace is built to scale.
          </p>

          {/* Section 3: Our Solutions */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Multi-Vendor Website Development Solutions
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Store size={32} className="text-secondary" /> Custom Multi-Vendor Marketplace Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We create fully customized multi-vendor websites in Noida based on your business requirements, industry, and target audience.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <ShoppingBag size={32} className="text-primary" /> E-Commerce Multi-Vendor Website Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Launch a multi-seller eCommerce website with features like product management, order tracking, commissions, reviews, and ratings.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Users size={32} className="text-secondary" /> B2B & B2C Multi-Vendor Platforms
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We develop B2B and B2C marketplace websites that connect buyers and sellers efficiently under a unified system.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <BarChart3 size={32} className="text-primary" /> Vendor Registration & Management System
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed mb-4">Our platforms include:</p>
                <div className="grid sm:grid-cols-2 gap-4 pl-12">
                   {["Vendor sign-up & approval", "Product & inventory management", "Order processing", "Earnings & commission tracking"].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                         <div className="w-1.5 h-1.5 bg-secondary rounded-full" /> {item}
                      </div>
                   ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <ShieldCheck size={32} className="text-secondary" /> Admin Dashboard Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">A powerful admin panel to manage vendors, products, orders, payments, and analytics from one place.</p>
              </div>
          </div>

          {/* Section 4: SEO & Security Grid */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             {/* SEO Column */}
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">SEO-Friendly Multi-Vendor Website Design</h2>
                <p className="text-gray-300 mb-8 text-lg">At SoftwareBazar, SEO is integrated into every multi-vendor website we build. Our SEO-optimized development includes:</p>
                <div className="space-y-4">
                   {[
                     "Clean & structured code", "SEO-friendly URLs", 
                     "Optimized category & product pages", "Fast page loading speed", 
                     "Mobile-first responsive design", "Schema-ready architecture"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Search size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">This helps your marketplace rank higher on Google and attract organic traffic.</p>
             </div>

             {/* Security & Payment Column */}
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Payment Gateway & Security Integration</h2>
                <p className="text-gray-300 mb-8 text-lg">We integrate secure and reliable payment gateways to ensure smooth transactions between buyers and vendors. Our solutions include:</p>
                <div className="space-y-4">
                   {[
                     "Multiple payment options", "Secure checkout process", 
                     "Commission-based payouts", "GST-ready invoicing"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Lock size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Security is a top priority in all our multi-vendor website development services in Noida.</p>
             </div>
          </div>

          {/* Section 5: Affordable & Future */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white text-center">Affordable Multi-Vendor Website Development in Noida</h2>
            <p className="text-gray-300 mb-8 text-lg">We provide cost-effective multi-vendor website development services in Delhi NCR for startups and enterprises. Our pricing is flexible and scalable as your business grows.</p>
            
            <div className="grid md:grid-cols-2 gap-8 mt-12 pt-12 border-t border-white/10">
               <div>
                  <h3 className="text-xl font-bold text-white uppercase mb-4">Why Multi-Vendor Websites Are the Future</h3>
                  <ul className="space-y-3">
                     {[
                        "Scale faster with multiple sellers", 
                        "Earn through commissions", 
                        "Expand product/service offerings", 
                        "Reduce inventory management burden"
                     ].map((li, i) => (
                        <li key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                           <ArrowRight size={14} className="text-primary" /> {li}
                        </li>
                     ))}
                  </ul>
               </div>
               <div className="bg-black/40 p-6 rounded-2xl border border-white/5">
                  <p className="text-gray-300 text-base leading-relaxed italic">
                     "With SoftwareBazar’s multi-vendor website development services in Noida, you can launch and scale your marketplace with confidence."
                  </p>
               </div>
            </div>
          </div>

          {/* FINAL CTA */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Start Your Multi-Vendor Marketplace with SoftwareBazar</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re looking for a reliable multi-vendor website development company in Delhi NCR and Noida, SoftwareBazar is your trusted technology partner.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Launch Marketplace <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default MultiVendor;