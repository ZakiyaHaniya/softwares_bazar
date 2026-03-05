import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Comprehensive icon list verified to prevent ReferenceErrors
import { 
  ShoppingCart, Zap, Layout, CreditCard, Search, 
  CheckCircle2, ArrowRight, Rocket, ShieldCheck, 
  TrendingUp, RefreshCw, Smartphone, Store, Package, 
  Globe
} from "lucide-react";
import { Link } from "react-router-dom";

const QuickCartDevelopment = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="QuickCart Development Company | SoftwareBazar" 
        description="SoftwareBazar offers QuickCart development services in Delhi NCR and Noida to help businesses build high-performance, feature-rich, and secure online stores." 
        url="quickcart-development" 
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
              QuickCart Development <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Services</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Launch your online store faster with QuickCart development services in Delhi NCR and Noida by SoftwareBazar. We build high-performance, feature-rich QuickCart solutions that help businesses sell online efficiently, manage products easily, and scale without limits.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Our QuickCart platforms are secure, mobile-friendly, SEO-optimized, and conversion-focused.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Launch My Store <ArrowRight size={18} />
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
                    {/* FIXED: Replaced non-loading image with a reliable commerce/dashboard image */}
                    <img 
                      src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" 
                      alt="QuickCart E-commerce Dashboard" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <ShoppingCart size={16} className="text-primary" /> Store Active
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-[10px] text-green-500 font-bold uppercase">Live</span>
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

          {/* --- SECTION 2: BEST SERVICES --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Best QuickCart Development Services in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              As a trusted QuickCart development company in Noida, SoftwareBazar delivers customized e-commerce solutions designed to meet modern business needs.
            </p>
            <p className="font-bold text-white text-xl">
              Whether you’re a startup or a growing brand, we help you launch and manage your store with speed and confidence.
            </p>
          </div>

          {/* --- SECTION 3: WHAT IS QUICKCART --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
             <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">What Is QuickCart?</h2>
             <p className="text-gray-400 mb-8 text-lg text-center max-w-4xl mx-auto">
                QuickCart is a powerful e-commerce solution that allows businesses to scale easily. With our development services, you can:
             </p>
             <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
                {[
                  { t: "Manage products & categories", i: Package },
                  { t: "Handle orders & payments", i: CreditCard },
                  { t: "Track inventory in real time", i: Search },
                  { t: "Offer a smooth checkout", i: ShoppingCart },
                  { t: "Scale easily as sales grow", i: TrendingUp }
                ].map((item, i) => (
                   <div key={i} className="flex flex-col items-center gap-4 p-5 bg-black/40 border border-white/5 rounded-2xl text-center">
                      <item.i className="text-primary" size={28} />
                      <span className="text-xs font-bold uppercase tracking-widest text-gray-300">{item.t}</span>
                   </div>
                ))}
             </div>
             <p className="mt-12 text-center text-primary font-bold italic">Our QuickCart development services in Delhi NCR ensure your store is built for performance and growth.</p>
          </div>

          {/* --- SECTION 4: WHY CHOOSE US --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar for QuickCart?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             We combine e-commerce expertise with custom development.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              "Experienced QuickCart developers in Noida",
              "Fully customized QuickCart solutions",
              "Secure payment gateway integration",
              "Mobile-friendly shopping experience",
              "SEO-ready store structure",
              "Scalable & future-proof development"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>

          {/* --- SECTION 5: OUR SOLUTIONS --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our QuickCart Development Solutions
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Store size={32} className="text-secondary" /> Custom QuickCart Store Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Tailor-made e-commerce stores designed to match your brand and business goals.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-primary" /> QuickCart Theme Customization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Unique UI/UX design for better customer engagement and conversions.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <CreditCard size={32} className="text-secondary" /> Payment Gateway Integration
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Integration with secure payment options for smooth transactions.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <RefreshCw size={32} className="text-primary" /> QuickCart Upgrade & Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Improve speed, security, and features of your existing QuickCart store.</p>
              </div>
          </div>

          {/* --- SECTION 6: SEO & BUSINESS TYPES --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">SEO-Optimized Development</h2>
                <p className="text-gray-300 mb-8 text-lg">Our QuickCart development services in Noida follow SEO best practices:</p>
                <div className="space-y-4">
                   {[
                     "Fast page loading", "Mobile-first design", 
                     "Clean URL structure", "Search-engine-friendly product pages", 
                     "Optimized checkout flow"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Zap size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">This helps your online store rank higher and convert better.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">For All Business Types</h2>
                <p className="text-gray-300 mb-8 text-lg">We develop QuickCart solutions for:</p>
                <div className="space-y-4">
                   {[
                     "Startups", "Small & medium businesses", 
                     "Retail brands", "D2C companies", 
                     "Service-based sellers"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Globe size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Each store is designed to deliver smooth shopping experiences.</p>
             </div>
          </div>

          {/* --- SECTION 7: WHY CHOOSE QUICKCART --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white text-center">Why Choose QuickCart for Your Store?</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mt-12">
               {[
                  { t: "Launch faster", i: Rocket },
                  { t: "Manage products easily", i: Package },
                  { t: "Improve CX", i: Smartphone },
                  { t: "Increase online sales", i: TrendingUp },
                  { t: "Scale e-commerce", i: ShieldCheck }
               ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-3 p-6 bg-black/40 rounded-2xl border border-white/5 text-center">
                     <item.i className="text-primary" size={32} />
                     <p className="text-xs font-bold uppercase tracking-widest text-gray-400">{item.t}</p>
                  </div>
               ))}
            </div>
            <p className="mt-12 text-center text-gray-300 text-lg italic">
               "With SoftwareBazar, your QuickCart store is built to perform."
            </p>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Start Your QuickCart Project Today</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              Looking for a professional QuickCart development company in Noida or Delhi NCR? SoftwareBazar delivers reliable, high-performance QuickCart solutions.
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

export default QuickCartDevelopment;