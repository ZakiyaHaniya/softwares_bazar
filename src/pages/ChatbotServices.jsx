import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  Bot, MessageCircle, Clock, Zap, TrendingUp, Users, Database, 
  Smile, Globe, Target, ShoppingCart, Headphones, Brain, Cpu, 
  Layers, BarChart3, ShoppingBag, GraduationCap, HeartPulse, 
  Building2, Plane, Megaphone, Code, Search, Map, PenTool, 
  Link as LinkIcon, Rocket, RefreshCw, ShieldCheck, CheckCircle2, 
  ArrowRight, Settings, Smartphone, Briefcase
} from "lucide-react";
import { Link } from "react-router-dom";

const ChatbotServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Chatbot Services – AI Chatbot Development Company in Delhi NCR | SoftwaresBazar" 
        description="SoftwaresBazar provides advanced AI chatbot services designed to automate customer interactions, improve response time, and boost business productivity." 
        url="chatbot-services" 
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
            AI Chatbot <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Services</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-6 leading-relaxed text-base md:text-lg font-bold">
                In today’s fast-paced digital world, customers expect instant responses and personalized support 24/7. Businesses that fail to respond quickly often lose valuable leads and conversions. At SoftwaresBazar, we provide advanced AI chatbot services designed to automate customer interactions, improve response time, and boost business productivity.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                As a leading chatbot development company in Delhi NCR, we create intelligent, user-friendly chatbot solutions that help businesses automate communication across websites, WhatsApp, social media platforms, and mobile applications. Our chatbot services are built to enhance customer experience while reducing operational workload and support costs.
              </p>
              <p className="text-gray-500 italic mb-10 text-sm md:text-base border-l-4 border-primary pl-6 py-2">
                Whether you are a startup, small business, or enterprise company, our customized chatbot solutions can help you improve lead generation, automate responses, and increase engagement with potential customers.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Start Automating <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=2006&auto=format&fit=crop" 
                    alt="AI Chatbot Development" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <Bot size={16} className="text-primary" /> AI Assistant
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Online 24/7</span>
                     </div>
                     <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: "98%" }} transition={{ duration: 1.5 }} className="h-full bg-secondary rounded-full" />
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
            Why Businesses Need Chatbot Services Today
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              Modern customers want instant answers — they don’t want to wait for emails or long phone calls. AI chatbots provide real-time assistance and streamline communication between brands and customers.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Key benefits include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                     { t: "24/7 automated customer support", i: Clock },
                     { t: "Instant response to customer queries", i: Zap },
                     { t: "Increased lead generation and conversions", i: TrendingUp },
                     { t: "Reduced manual workload for support teams", i: Users },
                     { t: "Improved customer engagement and satisfaction", i: Smile },
                     { t: "Faster data collection and customer insights", i: Database },
                     { t: "Better website user experience", i: Globe }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl text-center">
              At SoftwaresBazar, we build smart chatbots that help businesses provide seamless communication and deliver consistent customer service anytime.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">Our Professional Chatbot Development Services</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6 mt-12">
            {[
              { t: "AI Chatbot Development", d: "We develop intelligent AI-powered chatbots that understand user queries and respond with relevant information. These chatbots learn from conversations and improve performance over time.", i: Brain },
              { t: "Website Chatbot Integration", d: "Our experts integrate chatbots directly into your business website to engage visitors instantly, answer queries, and capture potential leads automatically.", i: Globe },
              { t: "WhatsApp & Social Media Chatbots", d: "We create chatbots for WhatsApp, Facebook Messenger, Instagram, and other platforms to help businesses automate customer conversations across social media channels.", i: MessageCircle },
              { t: "Lead Generation Chatbots", d: "Our chatbots are designed to collect customer information, qualify leads, and help your sales team focus on high-quality prospects.", i: Target },
              { t: "E-commerce Chatbot Solutions", d: "We provide chatbot solutions for online stores to assist customers with product recommendations, order tracking, FAQs, and checkout support.", i: ShoppingCart },
              { t: "Customer Support Automation", d: "Automate repetitive customer service tasks such as appointment booking, order updates, FAQs, and service inquiries using smart chatbot automation.", i: Headphones }
            ].map((service, i) => (
              <div key={i} className="p-8 bg-[#111] border border-white/10 rounded-3xl group hover:border-primary transition-colors">
                <service.i size={32} className="text-secondary mb-6" />
                <h3 className="text-xl font-bold text-white mb-4 uppercase">{service.t}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{service.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION 4: BENEFITS & STRATEGY --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 rounded-[3rem] border border-white/10">
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-center text-white">Benefits of Choosing SoftwaresBazar</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Customized Chatbot Strategy", d: "We analyze your business model and create a chatbot that matches your industry.", i: Settings },
                { t: "AI & Automation Expertise", d: "Our team uses advanced AI tools and automation technologies to build scalable solutions.", i: Cpu },
                { t: "Multi-Platform Integration", d: "We integrate chatbots across websites, apps, CRM systems, and social media.", i: Layers },
                { t: "Improved Customer Engagement", d: "Our chatbots provide personalized experiences that keep customers engaged.", i: Users },
                { t: "Data-Driven Insights", d: "We help you track customer behavior and interactions to improve strategy.", i: BarChart3 }
              ].map((feat, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl text-center group hover:bg-black transition-colors">
                  <feat.i className="text-primary mx-auto mb-4" size={28} />
                  <h4 className="text-sm font-bold text-white uppercase mb-2">{feat.t}</h4>
                  <span className="text-[10px] text-gray-400 leading-tight">{feat.d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- SECTION 5: INDUSTRIES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
           <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
              <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Industries We Serve</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
                 {[
                   { t: "E-commerce", i: ShoppingBag },
                   { t: "Education", i: GraduationCap },
                   { t: "Healthcare", i: HeartPulse },
                   { t: "Real Estate", i: Building2 },
                   { t: "Travel", i: Plane },
                   { t: "Marketing", i: Megaphone },
                   { t: "IT & Software", i: Code },
                   { t: "Service", i: Briefcase }
                 ].map((item, i) => (
                    <div key={i} className="flex flex-col items-center gap-3 text-gray-300 text-[10px] font-black uppercase text-center p-4 bg-white/5 rounded-2xl">
                       <item.i size={20} className="text-secondary" />
                       <span>{item.t}</span>
                    </div>
                 ))}
              </div>
              <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">No matter your industry, we design chatbots that help automate processes and improve customer communication.</p>
           </div>
        </div>

        {/* --- SECTION 6: PROCESS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
           <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white text-center">Our Chatbot Development Process</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Requirement Analysis", d: "Understanding your business needs and customer journey.", i: Search },
                { t: "Strategy Planning", d: "Creating chatbot conversation flow and automation strategy.", i: Map },
                { t: "Design & Development", d: "Building AI chatbot with advanced automation features.", i: PenTool },
                { t: "Integration & Testing", d: "Integrating chatbot with your website or platforms.", i: LinkIcon },
                { t: "Deployment", d: "Launching chatbot for live customer interactions.", i: Rocket },
                { t: "Optimization & Support", d: "Continuous monitoring and improvements for better performance.", i: RefreshCw }
              ].map((step, i) => (
                <div key={i} className="p-6 bg-black border border-white/5 rounded-2xl flex gap-4 items-start">
                   <step.i className="text-green-500 shrink-0" size={24} />
                   <div>
                      <h4 className="text-sm font-black uppercase text-white mb-1">{step.t}</h4>
                      <p className="text-xs text-gray-400">{step.d}</p>
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* --- SECTION 7: WHY CHOOSE US --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
            Why Choose SoftwaresBazar?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Experienced chatbot developers and digital marketing experts",
              "Customized automation solutions for every business",
              "Affordable chatbot development services in India",
              "Dedicated support and ongoing maintenance",
              "Focus on lead generation and customer engagement",
              "Proven strategies for improving conversions and efficiency"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                 <CheckCircle2 size={20} className="text-primary shrink-0" />
                 <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-12 text-center text-secondary font-black uppercase tracking-widest text-xl">
             Our goal is to help businesses simplify communication, automate repetitive tasks, and improve customer satisfaction.
          </p>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)]">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with Chatbot Services Today</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             If you want to improve customer engagement, automate responses, and grow your business with AI automation, SoftwaresBazar is here to help. Our advanced chatbot services are designed to streamline your business communication while increasing productivity.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Build My Chatbot <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default ChatbotServices;