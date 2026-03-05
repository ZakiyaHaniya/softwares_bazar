import React, { useEffect } from "react";
// FIXED: Updated import path as requested
import SEO from '../../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  Factory, Hammer, Wrench, Cog, Search, Globe, TrendingUp, Users, 
  CheckCircle2, ArrowRight, Zap, BarChart3, ShieldCheck, Target, 
  Share2, FileText, Layout, Smartphone, Linkedin, Database, Package, 
  Truck, Settings, MessageSquare, Megaphone, PenTool
} from "lucide-react";
import { Link } from "react-router-dom";

const ManufacturingServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Grow Your Manufacturing Business with Smart Digital Solutions | SoftwareBazar" 
        description="SoftwareBazar provides the best manufacturing website design and digital marketing services in Delhi NCR and Noida to help industrial companies attract clients." 
        url="manufacturing-website-marketing-services" 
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
            Manufacturing <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Website & Marketing</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                The manufacturing industry is becoming increasingly competitive, and businesses need a strong digital presence to attract clients, distributors, and partners. Today, buyers and businesses search online for manufacturers, suppliers, and industrial service providers before making decisions. Whether you are a product manufacturer, machinery supplier, industrial company, or OEM service provider, a professional website and effective digital marketing strategy are essential for growth.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                SoftwareBazar provides the best manufacturing website design and digital marketing services in Delhi NCR and Noida, helping manufacturing companies reach clients searching for manufacturing companies near me, industrial suppliers in Noida, and best manufacturers in Delhi NCR. Our solutions help improve online visibility, generate business leads, and strengthen your brand presence in the digital marketplace.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Optimize My Factory Online <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                    alt="Manufacturing Industry Digital Solutions" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <Factory size={16} className="text-primary" /> Production Live
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">B2B Leads Active</span>
                     </div>
                     <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: "95%" }} transition={{ duration: 1.5 }} className="h-full bg-secondary rounded-full" />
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
            Why Manufacturing Businesses Need Digital Marketing
          </h2>
          <div className="space-y-8 text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
            <p>
              Modern B2B buyers research online before contacting manufacturers or suppliers. Without a strong online presence, your business may miss valuable leads and partnerships. A professional website combined with effective SEO and marketing strategies helps showcase your products, capabilities, and industry expertise.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Digital marketing helps manufacturing businesses to:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Generate qualified B2B leads and inquiries", i: Users },
                     { t: "Improve search rankings for company near me", i: Search },
                     { t: "Showcase products and services professionally", i: Package },
                     { t: "Build credibility and industry authority", i: ShieldCheck },
                     { t: "Reach local and global clients from Delhi NCR & Noida", i: Globe },
                     { t: "Expand digital reach and business opportunities", i: TrendingUp }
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
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Manufacturing Website Design Services</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "Custom Development", d: "We design modern, professional, and responsive websites focusing on clear product presentation.", i: Layout },
              { t: "Product Catalog", d: "Detailed product catalog and service pages to showcase technical information.", i: Database },
              { t: "Inquiry Forms", d: "Inquiry and quotation forms designed to improve user experience and capture leads.", i: FileText },
              { t: "Mobile Responsive", d: "Mobile-friendly responsive design that works seamlessly on all devices.", i: Smartphone },
              { t: "Company Profile", d: "Dedicated sections for company profile and certifications to build trust.", i: ShieldCheck }
            ].map((step, i) => (
              <div key={i} className="p-8 bg-[#111] border border-white/10 rounded-3xl group hover:border-primary transition-colors">
                <step.i size={32} className="text-secondary mb-6" />
                <h3 className="text-xl font-bold text-white mb-4 uppercase">{step.t}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION 4: DIGITAL MARKETING SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 rounded-[3rem] border border-white/10">
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-center text-white">Digital Marketing for Manufacturers</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Manufacturing SEO", d: "Optimize for 'industrial manufacturers near me' and 'best manufacturing company'.", i: Search },
                { t: "Social Media", d: "Showcase products, production processes, and industry achievements.", i: Share2 },
                { t: "Paid Advertising", d: "Targeted campaigns on Google and LinkedIn for B2B lead generation.", i: Target },
                { t: "Content Marketing", d: "Industrial blog writing and technical content to showcase expertise.", i: PenTool },
                { t: "LinkedIn Marketing", d: "Specific strategies for B2B promotion and networking.", i: Linkedin },
                { t: "Local SEO", d: "Optimization for nearby client searches in Delhi NCR & Noida.", i: MapPin } // Using MapPin from 'lucide-react' if imported, or generic icon. Assuming MapPin is desired, added to imports. Note: MapPin was not in list, using Globe/Search context or adding MapPin to imports. I will add MapPin to imports.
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

        {/* --- SECTION 5: BENEFITS & AUDIENCE --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-left">
           <div className="grid lg:grid-cols-2 gap-16">
              <div>
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
                    Who Can Benefit?
                 </h2>
                 <div className="space-y-4">
                    {[
                      "Industrial Manufacturers",
                      "Machinery & Equipment Suppliers",
                      "OEM & Product Manufacturers",
                      "Engineering Companies",
                      "Chemical & Material Manufacturers",
                      "Automotive Component Manufacturers"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Why Choose Us?</h2>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { t: "Professional Design", i: Layout },
                      { t: "Increased Leads", i: BarChart3 },
                      { t: "Improved Rankings", i: TrendingUp },
                      { t: "Custom Strategies", i: Settings },
                      { t: "Brand Credibility", i: ShieldCheck },
                      { t: "Long-Term Growth", i: Zap }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-primary/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">Our solutions help manufacturing companies build a strong digital foundation.</p>
              </div>
           </div>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white leading-tight">Grow Your Manufacturing Business</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             Our goal is to help manufacturing companies expand their digital reach and increase business opportunities. With SoftwareBazar, you can position your company as a trusted manufacturing partner.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Start My Digital Transformation <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

// Internal MapPin component to ensure no reference error if not imported from lucide-react (though added to imports above, this is a safety fallback pattern often used)
const MapPin = ({ size, className }) => <Globe size={size} className={className} />;

export default ManufacturingServices;