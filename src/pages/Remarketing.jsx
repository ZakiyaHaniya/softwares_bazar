import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  RefreshCw, Target, Users, BarChart3, Globe, Facebook, 
  Instagram, Linkedin, Youtube, ShoppingCart, MousePointer2, 
  Eye, Search, Code, PenTool, Rocket, Building2, GraduationCap, 
  HeartPulse, Briefcase, CheckCircle2, ArrowRight, Zap, 
  Layout, Settings, PieChart, Layers, MapPin, Activity, Megaphone
} from "lucide-react";
import { Link } from "react-router-dom";

const RemarketingCampaigns = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Remarketing Campaign Services in Delhi NCR – SoftwareBazar" 
        description="SoftwareBazar provides advanced remarketing campaign services in Delhi NCR and Noida to reconnect with users who have already shown interest in your products." 
        url="remarketing-campaign-services" 
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Poppins']">
        
        {/* --- SECTION 1: HERO (Centered Heading) --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-24 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }} 
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight"
          >
            Remarketing <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Campaign Services</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Most visitors don’t convert on their first visit — and that’s where remarketing campaigns help your business grow faster. At SoftwareBazar, we provide advanced remarketing campaign services in Delhi NCR and Noida to reconnect with users who have already shown interest in your products or services.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Our expert team builds targeted remarketing strategies using Google Ads, Facebook Ads, Instagram Ads, and Display Networks to bring back potential customers and increase conversion rates. Whether you run an ecommerce business, service company, or startup, our remarketing solutions help you stay visible to your audience and turn lost visitors into paying customers.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Reconnect & Convert <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
                    alt="Remarketing and Audience Retargeting Analytics" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <RefreshCw size={16} className="text-primary" /> Retargeting Active
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Converting Leads</span>
                     </div>
                     <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: "96%" }} transition={{ duration: 1.5 }} className="h-full bg-secondary rounded-full" />
                     </div>
                  </div>
               </div>
               <div className="absolute -inset-6 bg-primary/20 blur-3xl -z-10 rounded-full opacity-40 animate-pulse" />
            </motion.div>
          </div>
        </div>

        <hr className="border-white/5 my-12" />

        {/* --- SECTION 2: WHAT IS REMARKETING --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            What Are Remarketing Campaigns?
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed text-left">
            <p>
              Remarketing campaigns allow you to show targeted ads to users who previously visited your website, interacted with your content, or abandoned their cart. Instead of targeting cold audiences, remarketing focuses on high-intent users, making it one of the most effective digital marketing strategies.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <p className="text-gray-300 text-lg">
                 Our remarketing agency in Noida and Delhi NCR creates customized audience lists and strategic ad campaigns designed to improve engagement and maximize ROI.
               </p>
            </div>
          </div>
        </div>

        {/* --- SECTION 3: SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Remarketing Campaign Services</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6 mt-12 text-left">
            {[
              { t: "Google Remarketing Campaigns", d: "We create Google Display and Search remarketing campaigns that keep your brand visible across websites, apps, and YouTube channels.", i: Globe },
              { t: "Social Media Remarketing", d: "Our team designs high-performance remarketing campaigns on Facebook, Instagram, and LinkedIn to re-engage audiences.", i: Facebook },
              { t: "Ecommerce Remarketing", d: "Recover abandoned carts and increase product sales with dynamic remarketing ads. Perfect for ecommerce businesses.", i: ShoppingCart },
              { t: "Custom Audience Targeting", d: "We segment audiences based on behavior, interests, and website activity to deliver personalized advertising experiences.", i: Users },
              { t: "Conversion Optimization", d: "Our strategies focus on increasing engagement, improving click-through rates, and maximizing campaign performance.", i: MousePointer2 }
            ].map((service, i) => (
              <div key={i} className="p-8 bg-[#111] border border-white/10 rounded-3xl group hover:border-primary transition-colors">
                <service.i size={32} className="text-secondary mb-6" />
                <h3 className="text-xl font-bold text-white mb-4 uppercase">{service.t}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{service.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION 4: PROCESS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 rounded-[3rem] border border-white/10">
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-center text-white">Our Remarketing Process</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Audience Analysis", d: "Identify high-intent users and target segments.", i: Search },
                { t: "Pixel & Tracking Setup", d: "Install tracking tools for accurate data collection.", i: Code },
                { t: "Campaign Strategy Planning", d: "Develop customized remarketing strategies.", i: Layers },
                { t: "Ad Design & Creation", d: "Create engaging creatives and ad copies.", i: PenTool },
                { t: "Campaign Launch", d: "Monitor performance and improve results.", i: Rocket },
                { t: "Reporting & Analytics", d: "Provide performance insights and ROI tracking.", i: BarChart3 }
              ].map((step, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl text-center group hover:bg-black transition-colors">
                  <step.i className="text-primary mx-auto mb-4" size={28} />
                  <span className="text-[12px] font-black uppercase tracking-widest text-white block mb-2">{step.t}</span>
                  <span className="text-xs text-gray-400">{step.d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- SECTION 5: WHY CHOOSE US & INDUSTRIES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-left">
           <div className="grid lg:grid-cols-2 gap-16">
              <div>
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
                    Why Choose SoftwareBazar?
                 </h2>
                 <div className="space-y-4">
                    {[
                      "Experienced digital marketing professionals",
                      "Customized remarketing strategies",
                      "Advanced audience segmentation",
                      "Conversion-focused campaign optimization",
                      "Transparent reporting and analytics",
                      "Affordable digital marketing solutions"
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
                      { t: "Ecommerce & Online Stores", i: ShoppingCart },
                      { t: "Real Estate Businesses", i: Building2 },
                      { t: "Education & Coaching", i: GraduationCap },
                      { t: "Healthcare & Clinics", i: HeartPulse },
                      { t: "Local Businesses", i: MapPin },
                      { t: "IT & Software Companies", i: Briefcase }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-primary/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">We provide remarketing services for various industries.</p>
              </div>
           </div>
        </div>

        {/* --- SECTION 6: BENEFITS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
           <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white">Benefits of Remarketing Services</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {[
                "Higher conversion rates from returning visitors",
                "Improved brand recall and visibility",
                "Cost-effective advertising strategy",
                "Better audience targeting and personalization",
                "Increased customer engagement",
                "Stronger ROI from digital marketing campaigns"
              ].map((text, i) => (
                <div key={i} className="p-6 bg-black border border-white/5 rounded-2xl flex gap-4 items-center">
                   <Zap className="text-green-500 shrink-0" size={24} />
                   <p className="text-sm font-black uppercase text-gray-400">{text}</p>
                </div>
              ))}
           </div>
           <p className="mt-12 text-gray-300 text-lg font-bold italic uppercase tracking-wider">
              Remarketing ensures your business stays in front of potential customers even after they leave your website.
           </p>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Grow Your Business with High-Performance Remarketing</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             Remarketing campaigns are one of the most powerful ways to increase conversions and maximize advertising ROI. Whether you want to improve sales, generate leads, or boost website engagement, our remarketing campaign services in Delhi NCR help you achieve your marketing goals faster.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Start My Campaign <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default RemarketingCampaigns;