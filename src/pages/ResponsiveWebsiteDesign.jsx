import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Comprehensive icon list verified to prevent ReferenceErrors
import { 
  Smartphone, Monitor, Tablet, Zap, Search, CheckCircle2, 
  ArrowRight, Rocket, Layout, Globe, TrendingUp, 
  Briefcase, MousePointer2, ShieldCheck, BarChart3
} from "lucide-react";
import { Link } from "react-router-dom";

const ResponsiveWebsiteDesign = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Business Responsive Website Design Services | SoftwareBazar" 
        description="SoftwareBazar delivers professional business responsive website design services in Delhi NCR and Noida that ensure flawless performance across mobiles, tablets, laptops, and desktops." 
        url="responsive-website-design" 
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
              Responsive Website <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Design Services</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  In a mobile-first digital world, your website must look perfect on every screen. SoftwareBazar delivers professional business responsive website design services in Delhi NCR and Noida that ensure flawless performance across mobiles, tablets, laptops, and desktops.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  We design fast, flexible, SEO-friendly, and conversion-focused responsive websites that help businesses attract, engage, and convert customers on any device.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Go Mobile-First <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop" 
                      alt="Responsive Website Design Across Devices" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Smartphone size={16} className="text-primary" /> Multi-Device Support
                          </div>
                          <div className="flex gap-2">
                             <Monitor size={14} className="text-gray-400" />
                             <Tablet size={14} className="text-gray-400" />
                             <Smartphone size={14} className="text-white" />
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

          {/* --- SECTION 2: TOP COMPANY --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Top Responsive Website Design Company in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              SoftwareBazar is a trusted responsive website design company in Noida, serving startups, SMEs, and enterprises with modern, user-centric designs. Our responsive websites adapt automatically to screen size, resolution, and orientation—providing a seamless user experience everywhere.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-4">What Is Responsive Website Design?</h3>
               <p className="text-gray-400 mb-6 text-base">
                  Responsive website design is an approach where a website automatically adjusts layout, images, and content based on the user’s device.
               </p>
               <ul className="grid md:grid-cols-2 gap-4">
                  {[
                     "Better mobile user experience",
                     "Higher Google rankings (mobile-friendly SEO)",
                     "Faster loading on all devices",
                     "Increased engagement & conversions"
                  ].map((item, i) => (
                     <li key={i} className="flex items-center gap-3 text-gray-300 text-sm">
                        <CheckCircle2 size={16} className="text-secondary" /> {item}
                     </li>
                  ))}
               </ul>
            </div>
          </div>

          {/* --- SECTION 3: WHY CHOOSE US --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar for Responsive Website Design?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             We focus on design, performance, and SEO together, not separately.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              "Expert responsive website designers in Noida",
              "Mobile-first & SEO-optimized design",
              "Clean UI/UX with high conversion focus",
              "Fast loading & performance optimization",
              "Secure, scalable & future-ready websites",
              "Affordable responsive web design packages"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>

          {/* --- SECTION 4: OUR SERVICES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Business Responsive Website Design Services
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-secondary" /> Custom Responsive Website Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We create custom responsive websites aligned with your brand identity, business goals, and audience behavior.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Smartphone size={32} className="text-primary" /> Mobile-First Website Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our designs follow a mobile-first approach, ensuring top performance on smartphones—where most users start their journey.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Briefcase size={32} className="text-secondary" /> Corporate & Business Responsive Websites
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Perfect for companies needing professional, trustworthy, and conversion-optimized websites.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Search size={32} className="text-primary" /> SEO-Friendly Responsive Web Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed mb-4">We build websites with:</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 pl-12">
                   {["Optimized HTML & CSS", "Proper heading hierarchy", "Fast page speed", "Mobile-friendly layouts", "SEO-ready structure"].map((li, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                         <div className="w-1.5 h-1.5 bg-secondary rounded-full" /> {li}
                      </div>
                   ))}
                </div>
              </div>
          </div>

          {/* --- SECTION 5: AUDIENCE & BENEFITS --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">For Small Businesses & Startups</h2>
                <p className="text-gray-300 mb-8 text-lg">As a leading responsive website design company in Delhi NCR, we help:</p>
                <div className="space-y-4">
                   {[
                     "Startups launch mobile-ready websites", 
                     "Small businesses reach local customers", 
                     "Professionals build credibility", 
                     "Enterprises improve digital performance"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Rocket size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">Our responsive web design services in Noida ensure your site works perfectly everywhere.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Benefits of a Responsive Website</h2>
                <div className="space-y-4">
                   {[
                     { t: "Perfect display on all devices", i: Monitor },
                     { t: "Faster loading speed", i: Zap },
                     { t: "Improved SEO & Google rankings", i: TrendingUp },
                     { t: "Professional brand image", i: ShieldCheck },
                     { t: "Lower maintenance cost (single website)", i: Layout }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <item.i size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{item.t}</span>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          {/* --- SECTION 6: ESSENTIAL FOR GROWTH --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white text-center">Why Responsive Website Design Is Essential</h2>
            <p className="text-gray-300 mb-12 text-lg text-center max-w-4xl mx-auto">Without responsive design, businesses risk high bounce rates, poor mobile experience, lower Google rankings, and lost leads.</p>
            
            <div className="flex justify-center">
                <div className="flex flex-col items-center gap-4 p-8 bg-black/40 border border-white/5 rounded-2xl text-center max-w-2xl">
                   <Globe size={48} className="text-primary" />
                   <p className="text-xl font-bold text-white uppercase tracking-widest">Global Accessibility</p>
                   <p className="text-gray-400 text-sm">"With SoftwareBazar’s responsive website design services in Noida, your business stays competitive, accessible, and future-proof."</p>
                </div>
            </div>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with SoftwareBazar</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re looking for a reliable responsive website design company in Delhi NCR and Noida, SoftwareBazar is your trusted technology partner.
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

export default ResponsiveWebsiteDesign;