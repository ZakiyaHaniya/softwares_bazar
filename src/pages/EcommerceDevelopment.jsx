import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
import { 
  ShoppingBag, CreditCard, Tag, TrendingUp, Smartphone, 
  Truck, ShieldCheck, Search, Globe, ChevronRight 
} from "lucide-react";
import { Link } from "react-router-dom";

// --- UNIQUE ANIMATIONS (Storefront Theme) ---
const shelfVariant = {
  hidden: { opacity: 0, x: -50 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.1, duration: 0.5, type: "spring" }
  })
};

const receiptUnroll = {
  hidden: { scaleY: 0, originY: 0 },
  visible: { scaleY: 1, transition: { duration: 0.8, ease: "easeOut" } }
};

const floatBag = {
  animate: {
    y: [0, -15, 0],
    rotate: [0, 5, -5, 0],
    transition: { duration: 5, repeat: Infinity, ease: "easeInOut" }
  }
};

// --- COMPONENTS ---

const ServiceProduct = ({ icon: Icon, title, desc, index }) => (
  <motion.div
    custom={index}
    variants={shelfVariant}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    className="bg-[#111] group hover:bg-[#161616] border border-white/10 rounded-xl p-6 transition-all relative overflow-hidden"
  >
    {/* Product Tag Decoration */}
    <div className="absolute top-4 right-4 bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
      Service
    </div>
    
    <div className="w-14 h-14 bg-black border border-white/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
      <Icon className="text-gray-300 group-hover:text-primary" size={28} />
    </div>
    
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    
    <div className="mt-6 flex items-center text-primary text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
      View Details <ChevronRight size={16} />
    </div>
  </motion.div>
);

const BenefitItem = ({ text }) => (
  <li className="flex items-center gap-3 text-gray-300 py-3 border-b border-dashed border-gray-700 last:border-0">
    <div className="w-5 h-5 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center shrink-0">
      <ShieldCheck size={12} />
    </div>
    <span className="text-sm font-medium">{text}</span>
  </li>
);

const EcommerceDevelopment = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="E-Commerce Development Services | SoftwaresBazar" 
        description="Grow your online store with expert E-Commerce Development services. SoftwaresBazar builds secure, scalable, high-converting eCommerce websites that sell." 
        url="E-Commerce-Development" 
      />
      
      {/* Schema Integration */}
      <article itemScope itemType="https://schema.org/WebPage" className="hidden">
        <meta itemProp="name" content="E-Commerce Development Services"/>
        <meta itemProp="description" content="Professional E-Commerce Development for modern online businesses."/>
        <meta itemProp="image" content="https://softwaresbazar.com/src/assets/logo.png"/>
        <meta itemProp="author" content="Softwares Bazar"/>
      </article>

      <div className="relative z-10 min-h-screen text-white bg-[#050505] overflow-x-hidden font-['Montserrat']">
        
        {/* --- SECTION 1: HERO (Centered Storefront) --- */}
        <div className="relative pt-32 pb-20 px-6 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.05)_0%,#050505_70%)]">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-5xl mx-auto relative z-10"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-white/5 border border-white/10 rounded-full backdrop-blur-md">
                <ShoppingBag size={14} className="text-primary" />
                <span className="text-xs font-bold uppercase tracking-widest text-gray-300">Open for Business 24/7</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-8 leading-tight uppercase">
                E-Commerce Development <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                   Company in Delhi
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-3xl mx-auto mb-10">
                The future of business is online. <span className="text-white font-bold">SoftwareBazar</span> delivers secure, scalable, and SEO-friendly e-commerce solutions for startups and enterprises in Noida and Delhi NCR.
              </p>

              <div className="flex justify-center gap-6">
                 <Link to="/contact" className="px-10 py-4 bg-primary text-black font-bold uppercase tracking-widest rounded hover:bg-white transition-colors shadow-[0_10px_30px_-10px_rgba(0,194,255,0.3)]">
                   Build Your Store
                 </Link>
              </div>
            </motion.div>
            
            {/* Floating Background Icons */}
            <motion.div animate={floatBag} className="absolute top-1/4 left-[10%] opacity-10 hidden lg:block">
               <ShoppingBag size={120} />
            </motion.div>
            <motion.div animate={floatBag} className="absolute top-1/3 right-[10%] opacity-10 hidden lg:block">
               <Tag size={100} />
            </motion.div>
        </div>

        {/* --- SECTION 2: WHY CHOOSE (Receipt Layout) --- */}
        <div className="py-24 border-y border-white/10 bg-[#0a0a0a]">
          <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-2 gap-16 items-start">
             
             {/* Left: Content */}
             <div className="sticky top-24">
               <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Trust <span className="text-primary">SoftwareBazar?</span></h2>
               <p className="text-gray-400 mb-8 leading-relaxed text-lg">
                 Choosing the right e-commerce partner impacts your revenue directly. We focus on usability, performance, and sales growth to ensure your store converts visitors into loyal customers.
               </p>
               
               <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#111] p-6 rounded-xl border border-white/5">
                     <TrendingUp className="text-green-500 mb-3" size={32} />
                     <h4 className="font-bold text-white">Sales Focused</h4>
                     <p className="text-xs text-gray-500 mt-1">Optimized for conversion</p>
                  </div>
                  <div className="bg-[#111] p-6 rounded-xl border border-white/5">
                     <ShieldCheck className="text-blue-500 mb-3" size={32} />
                     <h4 className="font-bold text-white">Secure</h4>
                     <p className="text-xs text-gray-500 mt-1">PCI-DSS Compliant</p>
                  </div>
               </div>
             </div>

             {/* Right: "Receipt" Animation List */}
             <div className="relative">
                <div className="absolute -top-4 -left-4 w-full h-full bg-primary/5 rounded-t-xl -z-10" />
                <motion.div 
                  variants={receiptUnroll}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="bg-white text-black p-8 rounded-t-xl shadow-2xl relative"
                >
                   {/* Receipt jagged edge effect */}
                   <div className="absolute bottom-[-10px] left-0 w-full h-[20px] bg-[linear-gradient(45deg,transparent_33.333%,#fff_33.333%,#fff_66.667%,transparent_66.667%),linear-gradient(-45deg,transparent_33.333%,#fff_33.333%,#fff_66.667%,transparent_66.667%)] bg-[length:20px_40px] bg-[position:0_0] rotate-180" />

                   <div className="text-center border-b-2 border-dashed border-black/20 pb-6 mb-6">
                      <h3 className="text-2xl font-black uppercase tracking-widest">Store Specs</h3>
                      <p className="text-sm text-gray-500 mt-1">Delhi NCR & Noida Division</p>
                   </div>

                   <ul className="space-y-1">
                      <li className="flex justify-between py-2 border-b border-gray-100 font-bold text-gray-800">
                         <span>Feature Item</span>
                         <span>Included</span>
                      </li>
                      {[
                        "Experienced Developers", 
                        "Custom Scalable Solutions", 
                        "Mobile-Friendly Design", 
                        "SEO Architecture",
                        "Secure Payment Gateways",
                        "Fast Loading Speed",
                        "Affordable Packages",
                        "Ongoing Maintenance"
                      ].map((item, i) => (
                        <li key={i} className="flex justify-between py-2 border-b border-gray-100 text-sm text-gray-600">
                           <span>{item}</span>
                           <span className="text-green-600">✔</span>
                        </li>
                      ))}
                   </ul>

                   <div className="mt-6 pt-4 border-t-2 border-black font-mono text-center text-xs text-gray-500">
                      THANK YOU FOR CHOOSING SOFTWAREBAZAR
                   </div>
                </motion.div>
             </div>
          </div>
        </div>

        {/* --- SECTION 3: SERVICES SHELF (Grid) --- */}
        <div className="max-w-[1400px] mx-auto px-6 py-24">
           <div className="text-center mb-16">
             <h2 className="text-3xl font-bold mb-4">Our E-Commerce Services</h2>
             <p className="text-gray-400">Everything you need to sell online efficiently.</p>
           </div>

           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ServiceProduct 
                index={0}
                icon={ShoppingBag} 
                title="Custom Development" 
                desc="Unique stores with flexible features tailored to your specific business model in Noida."
              />
              <ServiceProduct 
                index={1}
                icon={Smartphone} 
                title="E-Commerce Design" 
                desc="Intuitive navigation and engaging layouts designed to optimize checkout flows."
              />
              <ServiceProduct 
                index={2}
                icon={Globe} 
                title="Multi-Vendor Platforms" 
                desc="Launch marketplaces where multiple sellers manage products and orders in one place."
              />
              <ServiceProduct 
                index={3}
                icon={CreditCard} 
                title="Payment Integration" 
                desc="Secure gateways, shipping APIs, tax systems, and inventory management integration."
              />
              <ServiceProduct 
                index={4}
                icon={Search} 
                title="SEO-Friendly Stores" 
                desc="Schema-ready architecture and optimized product pages to rank higher on Google."
              />
              <ServiceProduct 
                index={5}
                icon={Truck} 
                title="Platform Migration" 
                desc="Seamlessly move your store to a modern, scalable architecture with zero data loss."
              />
           </div>
        </div>

        {/* --- SECTION 4: SEO & SECURITY (Dark Panel) --- */}
        <div className="bg-[#111] py-20 border-t border-white/10">
          <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-2 gap-16">
             <div>
               <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                 <Search className="text-primary" /> SEO That Ranks
               </h3>
               <p className="text-gray-400 mb-6">
                 SEO is critical for e-commerce. Without traffic, there are no sales. Our development includes:
               </p>
               <ul className="grid grid-cols-2 gap-4">
                 <BenefitItem text="Optimized URLs" />
                 <BenefitItem text="Fast Loading" />
                 <BenefitItem text="Mobile-First" />
                 <BenefitItem text="Schema Markup" />
               </ul>
             </div>

             <div>
               <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                 <ShieldCheck className="text-secondary" /> Secure & Scalable
               </h3>
               <p className="text-gray-400 mb-6">
                 Security is non-negotiable. We ensure your store remains safe and reliable even during peak sales.
               </p>
               <ul className="grid grid-cols-2 gap-4">
                 <BenefitItem text="SSL Integration" />
                 <BenefitItem text="Data Protection" />
                 <BenefitItem text="Scalable Server" />
                 <BenefitItem text="Secure Auth" />
               </ul>
             </div>
          </div>
        </div>

        {/* --- SECTION 5: CTA --- */}
        <div className="py-24 text-center px-6">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Sell Online?</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
             Affordable e-commerce website development in Delhi NCR tailored for Startups, SMEs, and Enterprises.
          </p>
          <Link to="/contact" className="inline-block px-12 py-4 bg-white text-black font-bold uppercase tracking-widest rounded hover:bg-gray-200 transition-colors shadow-xl">
            Launch My Store
          </Link>
        </div>

      </div>
    </>
  );
};

export default EcommerceDevelopment;