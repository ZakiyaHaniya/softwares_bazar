import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  MessageCircle, Smartphone, Zap, Users, Target, Bot, Megaphone, 
  Activity, ShieldCheck, BarChart3, ArrowRight, CheckCircle2, 
  ShoppingCart, Building2, GraduationCap, HeartPulse, Utensils, 
  Briefcase, Rocket, Layout, Settings, Globe, RefreshCw, Send, FileText
} from "lucide-react";
import { Link } from "react-router-dom";

const WhatsappMarketing = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="WhatsApp Marketing Services | WhatsApp Marketing Company in Noida – Software Bazar" 
        description="Software Bazar offers professional WhatsApp Marketing Services in Delhi designed to engage audiences, promote products, and generate leads." 
        url="whatsapp-marketing-services" 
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
            WhatsApp <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#25D366] to-[#128C7E]">Marketing Services</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                WhatsApp has become one of the most powerful communication platforms for businesses to connect directly with customers. At Software Bazar, we offer professional WhatsApp Marketing Services in Delhi designed to help businesses engage audiences, promote products, generate leads, and build long-term customer relationships.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                As a trusted WhatsApp Marketing Company in Noida, we help brands use WhatsApp Business solutions to send promotional messages, updates, offers, and personalized communications directly to their target audience. Our strategies focus on improving customer engagement while maintaining a professional brand presence.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Whether you are a startup, e-commerce business, or service provider, our WhatsApp marketing campaigns help you reach customers instantly and effectively.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-[#25D366] hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Start Messaging <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.unsplash.com/photo-1611746872915-64382b5c76da?q=80&w=2070&auto=format&fit=crop" 
                    alt="WhatsApp Business Communication Marketing" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <MessageCircle size={16} className="text-[#25D366]" /> Chat Active
                        </div>
                        <span className="text-[10px] text-[#25D366] font-bold uppercase tracking-widest animate-pulse">98% Open Rate</span>
                     </div>
                     <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: "98%" }} transition={{ duration: 1.5 }} className="h-full bg-[#25D366] rounded-full" />
                     </div>
                  </div>
               </div>
               <div className="absolute -inset-6 bg-[#25D366]/20 blur-3xl -z-10 rounded-full opacity-40 animate-pulse" />
            </motion.div>
          </div>
        </div>

        <hr className="border-white/5 my-12" />

        {/* --- SECTION 2: IMPORTANCE --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-[#25D366] pl-6">
            Why WhatsApp Marketing Is Important for Business Growth
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              WhatsApp marketing allows businesses to communicate directly with customers through a familiar and highly engaging platform.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Key benefits include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Instant communication with customers", i: Zap },
                     { t: "High message open and response rates", i: Activity },
                     { t: "Direct lead generation opportunities", i: Target },
                     { t: "Personalized customer engagement", i: Users },
                     { t: "Cost-effective marketing strategy", i: RefreshCw },
                     { t: "Improved customer support and retention", i: ShieldCheck }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-[#25D366] shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl text-center">
              Our WhatsApp marketing services in India help businesses improve communication and build stronger customer relationships.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-[#25D366]">Our WhatsApp Marketing Services</h2>
          
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12">
            {[
              { t: "Bulk Campaign Management", d: "We design and manage targeted promotional campaigns to reach customers efficiently.", i: Megaphone },
              { t: "Automated Messaging", d: "Our team implements automation tools for quick responses and chatbot setup.", i: Bot },
              { t: "Lead Generation", d: "We create strategies that focus on capturing high-quality leads and inquiries.", i: Target },
              { t: "Promotional & Offers", d: "We help promote discounts and product launches through engaging messages.", i: Zap },
              { t: "Engagement Strategies", d: "Our campaigns focus on building long-term relationships through consistent messaging.", i: Users }
            ].map((step, i) => (
              <div key={i} className="p-8 bg-[#111] border border-white/10 rounded-3xl group hover:border-[#25D366] transition-colors">
                <step.i size={32} className="text-[#25D366] mb-6" />
                <h3 className="text-xl font-bold text-white mb-4 uppercase">{step.t}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION 4: SOLUTIONS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 rounded-[3rem] border border-white/10">
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-center text-white">Features of Our Solutions</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { t: "Bulk Messaging Campaigns", i: Send },
                { t: "Business API Integration", i: Smartphone },
                { t: "Automated Message Sequences", i: RefreshCw },
                { t: "Lead Generation Campaigns", i: Target },
                { t: "Personalized Marketing", i: Users },
                { t: "Performance Tracking", i: BarChart3 },
                { t: "Customer Support Integration", i: Bot },
                { t: "Targeted Audience Segmentation", i: Layout }
              ].map((feat, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl text-center group hover:bg-black transition-colors">
                  <feat.i className="text-[#25D366] mx-auto mb-4" size={28} />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">{feat.t}</span>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-gray-500 font-medium italic uppercase tracking-widest text-xs">
              These services help businesses across Delhi NCR, Noida, and India maximize customer engagement.
            </p>
          </div>
        </div>

        {/* --- SECTION 5: WHY CHOOSE US --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-[#25D366] pl-6">
            Why Choose Software Bazar for WhatsApp Marketing?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Experienced Digital Professionals",
              "Customized Marketing Strategies",
              "Automated & Data-Driven Campaigns",
              "Transparent Reporting & Insights",
              "Affordable Marketing Solutions",
              "Local Market Expertise",
              "Focus on Customer Growth"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                 <CheckCircle2 size={20} className="text-[#25D366] shrink-0" />
                 <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-12 text-center text-[#25D366] font-black uppercase tracking-widest text-xl">
             We help businesses create meaningful conversations that lead to higher engagement.
          </p>
        </div>

        {/* --- SECTION 6: INDUSTRIES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
           <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
              <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Industries We Serve</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                 {[
                   { t: "E-commerce", i: ShoppingCart },
                   { t: "Real Estate", i: Building2 },
                   { t: "Education", i: GraduationCap },
                   { t: "Healthcare", i: HeartPulse },
                   { t: "Restaurants", i: Utensils },
                   { t: "Service-Based", i: Briefcase },
                   { t: "Startups & Corporate", i: Rocket }
                 ].map((item, i) => (
                    <div key={i} className="flex flex-col items-center gap-3 text-gray-300 text-[10px] font-black uppercase text-center p-4 bg-white/5 rounded-2xl group hover:bg-[#25D366]/10 transition-colors">
                       <item.i size={20} className="text-[#25D366]" />
                       <span>{item.t}</span>
                    </div>
                 ))}
              </div>
              <p className="mt-8 text-white font-bold border-l-4 border-[#25D366] pl-4 text-xs italic uppercase">Each campaign is tailored to your business model and target audience.</p>
           </div>
        </div>

        {/* --- SECTION 7: BENEFITS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
           <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white text-center">Benefits of Professional Services</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Faster Customer Communication", i: Zap },
                { t: "Higher Engagement Rates", i: Activity },
                { t: "Increased Lead Generation", i: Target },
                { t: "Improved Customer Satisfaction", i: CheckCircle2 },
                { t: "Stronger Brand Presence", i: Globe },
                { t: "Better Marketing ROI", i: BarChart3 }
              ].map((text, i) => (
                <div key={i} className="p-6 bg-black border border-white/5 rounded-2xl flex gap-4 items-center">
                   <text.i className="text-green-500 shrink-0" size={24} />
                   <p className="text-sm font-black uppercase text-gray-400 leading-tight">{text.t}</p>
                </div>
              ))}
           </div>
           <p className="mt-12 text-center text-gray-300 text-lg font-bold italic uppercase tracking-wider">
              Professional WhatsApp marketing helps businesses build strong digital communication channels.
           </p>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(37,211,102,0.1)]">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with WhatsApp Marketing Today</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             Partner with Software Bazar, a trusted WhatsApp Marketing Company in Delhi NCR & Noida, to connect with your customers through powerful messaging. From strategy to execution, we handle every aspect of your WhatsApp journey.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-[#25D366] text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(37,211,102,0.3)] text-sm md:text-base">
            Start Conversion Chat <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default WhatsappMarketing;