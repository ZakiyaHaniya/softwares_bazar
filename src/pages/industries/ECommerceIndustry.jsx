import React, { useEffect } from "react";
// FIXED: Updated import path as requested
import SEO from '../../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Every icon used in the arrays below is now explicitly imported here
import { 
  ShoppingBag, ShoppingCart, CreditCard, Truck, Layout, Smartphone, 
  Globe, Search, Target, Megaphone, Mail, Share2, BarChart3, 
  CheckCircle2, ShieldCheck, TrendingUp, Users, ArrowRight, Zap, 
  Briefcase, Rocket, Laptop, PenTool, MousePointer2, Layers, 
  RefreshCw, Sparkles, MessageSquare, Building2, Code
} from "lucide-react";
import { Link } from "react-router-dom";

const EcommerceServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Build a Powerful Online Store & Grow Your E-Commerce Business | SoftwareBazar" 
        description="SoftwareBazar provides advanced ecommerce website development and digital marketing services in Delhi NCR and Noida to help businesses sell products online." 
        url="ecommerce-website-marketing-services" 
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Poppins']">
        
        {/* --- SECTION 1: HERO --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-24 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }} 
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight"
          >
            E-Commerce <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Website & Marketing</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                The ecommerce industry is growing rapidly, and businesses need a professional online store to stay competitive. At SoftwareBazar, we provide advanced ecommerce website development and digital marketing services in Delhi NCR and Noida designed to help businesses sell products online, reach targeted customers, and increase revenue.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Our expert team creates secure, user-friendly ecommerce platforms and implements performance-driven marketing strategies that boost product visibility and conversions. Whether you are launching a new online store or upgrading an existing one, our ecommerce solutions help your business succeed in the digital marketplace.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Launch My Store <ArrowRight size={18} />
              </Link>
            </div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.pexels.com/photos/34577/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                    alt="E-commerce Store Management" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <ShoppingBag size={16} className="text-primary" /> Store Online
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Sales Rising</span>
                     </div>
                     <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: "94%" }} transition={{ duration: 1.5 }} className="h-full bg-secondary rounded-full" />
                     </div>
                  </div>
               </div>
               <div className="absolute -inset-6 bg-primary/20 blur-3xl -z-10 rounded-full opacity-40 animate-pulse" />
            </motion.div>
          </div>
        </div>

        <hr className="border-white/5 my-12" />

        {/* --- SECTION 2: IMPORTANCE --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Why Ecommerce Digital Solutions Are Important
          </h2>
          <div className="space-y-8 text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
            <p>
              Customers prefer shopping online, making it essential for businesses to offer seamless digital experiences. A professionally designed ecommerce website improves user engagement, builds trust, and increases sales.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Key Benefits include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Increased online sales and conversions", i: TrendingUp },
                     { t: "Professional brand presence", i: ShieldCheck },
                     { t: "Secure and easy checkout experience", i: CreditCard },
                     { t: "Mobile-friendly shopping experience", i: Smartphone },
                     { t: "Better product visibility on search engines", i: Search },
                     { t: "Improved customer engagement and retention", i: Users }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
          </div>
        </div>

        {/* --- SECTION 3: SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Ecommerce Website Services</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "Custom Dev", d: "Fully customized online stores designed for high conversion.", i: Code },
              { t: "Multi-Vendor", d: "Build marketplaces where multiple sellers manage their own stores.", i: Layers },
              { t: "UI/UX Design", d: "Layouts that improve experience and reduce cart abandonment.", i: Layout },
              { t: "Integrations", d: "Secure payment systems and automated shipping solutions.", i: CreditCard },
              { t: "Mobile-Friendly", d: "Responsive platforms optimized for smartphones and tablets.", i: Smartphone }
            ].map((step, i) => (
              <div key={i} className="p-8 bg-[#111] border border-white/10 rounded-3xl group hover:border-primary transition-colors">
                <step.i size={32} className="text-secondary mb-6" />
                <h3 className="text-xl font-bold text-white mb-4 uppercase">{step.t}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION 4: MARKETING --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 rounded-[3rem] border border-white/10">
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-center text-white">Digital Marketing for E-Commerce</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Ecommerce SEO", d: "Product page optimization for search results.", i: Search },
                { t: "Google Shopping & PPC", d: "Targeted advertising for high-intent shoppers.", i: Target },
                { t: "Social Media Marketing", d: "Building brand awareness on visual platforms.", i: Share2 },
                { t: "Email & Remarketing", d: "Recovering abandoned carts and nurturing leads.", i: Mail },
                { t: "Influencer Marketing", d: "Leveraging social proof for product promotion.", i: Users },
                { t: "Conversion Optimization", d: "Maximizing ROI through behavioral insights.", i: MousePointer2 }
              ].map((feat, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl text-center group hover:bg-black transition-colors">
                  <feat.i className="text-primary mx-auto mb-4" size={28} />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-300 block mb-2">{feat.t}</span>
                  <span className="text-xs text-gray-500">{feat.d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- SECTION 5: PROCESS & INDUSTRIES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-left">
           <div className="grid lg:grid-cols-2 gap-16">
              <div>
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
                    Our Development Process
                 </h2>
                 <div className="space-y-4">
                    {[
                      "Business Requirement Analysis – Understand target customers",
                      "Platform Planning & Design – Create modern UI/UX",
                      "Development & Integration – Build secure stores",
                      "SEO Optimization – Improve search engine rankings",
                      "Marketing Campaign Launch – Promote through channels",
                      "Performance Tracking – Monitor sales and traffic"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Industries We Serve</h2>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { t: "Retail & Fashion", i: ShoppingBag },
                      { t: "Electronics & Gadgets", i: Laptop },
                      { t: "Beauty & Personal Care", i: Sparkles },
                      { t: "Grocery & Food Delivery", i: Truck },
                      { t: "Home Decor & Furniture", i: Building2 },
                      { t: "Multi-Vendor Marketplaces", i: Globe }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-primary/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">Every ecommerce solution is customized based on industry needs.</p>
              </div>
           </div>
        </div>

        {/* --- SECTION 6: WHY CHOOSE US --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
           <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white">Why Choose SoftwareBazar?</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {[
                "Experienced ecommerce developers and marketers",
                "Custom and scalable ecommerce platforms",
                "SEO-friendly product pages",
                "Mobile-optimized and fast-loading websites",
                "Affordable ecommerce development services in India",
                "Performance-focused marketing strategies"
              ].map((text, i) => (
                <div key={i} className="p-6 bg-black border border-white/5 rounded-2xl flex gap-4 items-center">
                   <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                   <p className="text-sm font-black uppercase text-gray-400">{text}</p>
                </div>
              ))}
           </div>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white leading-tight">Launch & Scale Your Store Today</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             A professional ecommerce platform is essential for selling products online and growing your business. With SoftwareBazar’s ecommerce services, you can build a secure online store and increase product visibility.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Start My E-Commerce Project <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>

      </div>
    </>
  );
};

export default EcommerceServices;