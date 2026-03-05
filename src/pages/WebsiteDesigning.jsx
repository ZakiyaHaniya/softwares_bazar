import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
import { 
  Monitor, Smartphone, Layout, ShoppingCart, 
  Search, CheckCircle2, RefreshCw, 
  BarChart3, ArrowRight, ShieldCheck, MousePointer2,
  Zap, Users 
} from "lucide-react";
import { Link } from "react-router-dom";

const WebDesign = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Web Design Company in Delhi NCR & Noida | SoftwareBazar" 
        description="Professional web design company in Delhi NCR and Noida delivering high-quality, responsive, and SEO-friendly website design services." 
        url="web-design" 
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Poppins']">
        
        {/* --- MAIN CONTENT START --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-24">
          
          {/* --- HERO SECTION --- */}
          <div className="mb-24">
            
            {/* 1. Centered Heading (Single Line on Desktop) */}
            <motion.h1 
              initial={{ opacity: 0, y: -20 }} 
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight text-center"
            >
              Web Design Company in <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Delhi NCR & Noida</span>
            </motion.h1>

            {/* 2. Split Layout for Content & Image */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              
              {/* Left Column: Text Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  In today’s digital world, your website is the first impression of your business. At SoftwareBazar, we are a professional web design company in Delhi NCR and Noida delivering high-quality, responsive, and SEO-friendly website design services that help businesses build trust, attract customers, and increase conversions.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  We specialize in creating custom web design solutions for startups, small businesses, enterprises, and eCommerce brands. Our goal is simple — design websites that look great, load fast, rank on Google, and generate leads.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Start Your Project <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=2070&auto=format&fit=crop" 
                      alt="Modern Web Design Interface" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Monitor size={16} className="text-primary" /> UI/UX Excellence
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
                            whileInView={{ width: "88%" }}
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

          {/* Section 1: Leading Web Design Services */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Leading Web Design Services in Delhi NCR & Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              SoftwareBazar offers end-to-end web design services in Noida and Delhi NCR, combining creativity, technology, and SEO best practices. Every website we design is crafted to reflect your brand identity while delivering an excellent user experience across all devices.
            </p>
            <p className="font-bold text-white text-xl">
              As a trusted website design company in Noida, we focus on performance-driven designs that convert visitors into customers.
            </p>
          </div>

          {/* Section 2: Why Choose SoftwareBazar */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar as Your Web Design Partner?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             Choosing the right web design agency can make or break your online success. Here’s why businesses trust SoftwareBazar:
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-20">
            {[
              "Experienced web designers in Delhi NCR & Noida",
              "Custom & modern website designs",
              "SEO-optimized web design for better Google rankings",
              "Mobile-friendly & responsive layouts",
              "Fast loading speed & performance optimization",
              "Affordable pricing with transparent packages",
              "Dedicated support & maintenance services"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 font-black uppercase tracking-widest text-sm mb-24">
            We don’t just design websites — we build digital growth platforms.
          </p>

          {/* Section 3: Professional Web Design Services */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Professional Web Design Services
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-secondary" /> Custom Website Design Services
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We provide custom website design in Noida tailored to your business goals, audience, and branding. No templates — only unique designs that set you apart from competitors.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Smartphone size={32} className="text-primary" /> Responsive Web Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our responsive website design services in Delhi NCR ensure your site looks perfect on mobiles, tablets, laptops, and desktops, improving both user experience and SEO rankings.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <ShieldCheck size={32} className="text-secondary" /> Business & Corporate Website Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We design professional business websites that establish credibility, showcase services, and generate qualified leads.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <ShoppingCart size={32} className="text-primary" /> E-Commerce Website Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our eCommerce web design services in Noida focus on user-friendly navigation, secure checkout, fast performance, and SEO-optimized product pages to maximize sales.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <MousePointer2 size={32} className="text-secondary" /> UI/UX Web Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our expert UI/UX designers create conversion-focused layouts that enhance engagement, reduce bounce rates, and improve customer retention.</p>
              </div>
          </div>

          {/* Section 4: SEO Friendly Breakdown */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">SEO-Friendly Web Design That Ranks on Google</h2>
                <p className="text-gray-300 mb-8 text-lg">At SoftwareBazar, SEO is integrated into the design process. We follow advanced on-page SEO practices to help your website rank for competitive local keywords in Delhi NCR and Noida.</p>
                <div className="space-y-4">
                   <h4 className="font-bold text-white uppercase text-sm">Our SEO-friendly web design includes:</h4>
                   {[
                     "Clean and optimized code", "Proper heading hierarchy (H1–H6)", 
                     "Optimized images & alt tags", "Fast page loading speed", 
                     "Mobile-first design approach", "SEO-friendly URLs and internal linking"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Search size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">This ensures your website is Google-ready from day one.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10 flex flex-col justify-center">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Affordable Web Design Packages in Noida</h2>
                <p className="text-gray-300 mb-8 text-lg">We offer affordable web design services in Delhi NCR without compromising on quality. Our flexible packages are suitable for:</p>
                <div className="flex flex-wrap gap-4 mb-8">
                   {["Startups", "Small businesses", "Growing enterprises"].map((tag, i) => (
                      <span key={i} className="px-5 py-2 bg-black border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest text-secondary">{tag}</span>
                   ))}
                </div>
                <p className="text-base text-gray-400 font-medium italic">You get high-quality design, SEO optimization, and ongoing support at competitive prices.</p>
             </div>
          </div>

          {/* Section 5: Website Redesign & SEO Importance */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <div className="grid md:grid-cols-2 gap-12">
               <div>
                  <h3 className="text-2xl font-bold text-white uppercase mb-6 flex items-center gap-4">
                    <RefreshCw size={28} className="text-primary animate-spin-slow" /> Website Redesign & Optimization Services
                  </h3>
                  <p className="text-lg text-gray-400 mb-6">Already have a website but not getting results? Our website redesign services in Noida focus on:</p>
                  <ul className="space-y-3">
                     {["Improving UI/UX", "Boosting website speed", "Enhancing SEO performance", "Increasing conversion rates"].map((li, i) => (
                        <li key={i} className="flex items-center gap-3 text-gray-400 text-base">
                           <div className="w-2 h-2 bg-primary rounded-full" /> {li}
                        </li>
                     ))}
                  </ul>
                  <p className="mt-6 text-white font-bold italic">We transform outdated websites into modern, high-performing digital assets.</p>
               </div>
               
               <div>
                  <h3 className="text-2xl font-bold text-white uppercase mb-6 flex items-center gap-4">
                    <BarChart3 size={28} className="text-secondary" /> Why SEO-Optimized Web Design Matters
                  </h3>
                  <p className="text-lg text-gray-400 mb-6">A visually attractive website alone is not enough. Without SEO, your website won’t rank or attract organic traffic. Our SEO-optimized web design services in Delhi NCR ensure:</p>
                  <ul className="space-y-3">
                     {["Higher visibility on Google", "Increased organic traffic", "Better user engagement", "Higher lead generation"].map((li, i) => (
                        <li key={i} className="flex items-center gap-3 text-gray-400 text-base">
                           <div className="w-2 h-2 bg-secondary rounded-full" /> {li}
                        </li>
                     ))}
                  </ul>
               </div>
            </div>
          </div>

          {/* FINAL CTA */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with SoftwareBazar Today</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re looking for a reliable web design company in Delhi NCR and Noida, SoftwareBazar is the right choice. We combine creativity, technology, and SEO to deliver websites that help your business grow online.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Launch Your Website <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default WebDesign;