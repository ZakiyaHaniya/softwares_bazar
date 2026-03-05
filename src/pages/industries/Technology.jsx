import React, { useEffect } from "react";
import SEO from '../../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  Laptop, Code, Rocket, Database, Smartphone, Globe, Search, 
  Target, PenTool, Share2, Linkedin, BarChart3, CheckCircle2, 
  ShieldCheck, TrendingUp, Users, ArrowRight, Zap, Briefcase, 
  Settings, Layers, MessageSquare, Layout, Activity, Megaphone
} from "lucide-react";
import { Link } from "react-router-dom";

const TechnologyServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Technology Website & Digital Marketing Services | IT & SaaS Marketing – SoftwareBazar" 
        description="SoftwareBazar provides professional technology website development and digital marketing services in Delhi NCR for IT companies, SaaS, and tech startups." 
        url="technology-website-marketing-services" 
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
            Technology <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Website & Digital Marketing</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                The technology industry is highly competitive and fast-growing, making a strong digital presence essential for success. At SoftwareBazar, we provide professional technology website development and digital marketing services in Delhi NCR designed to help IT companies, software startups, SaaS businesses, and tech brands expand their online reach and generate quality leads.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Our expert team builds modern, scalable websites and implements strategic digital marketing campaigns tailored for technology businesses. Whether you offer software solutions, IT services, mobile apps, or cloud platforms, our solutions help increase visibility, build brand authority, and drive business growth.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Scale My Tech Brand <ArrowRight size={18} />
              </Link>
            </div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.pexels.com/photos/3183158/pexels-photo-3183158.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                    alt="Modern Technology and IT Solutions" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <Rocket size={16} className="text-primary" /> System Online
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">High Scalability</span>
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
            Why Digital Solutions Are Important for Tech Businesses
          </h2>
          
          <div className="space-y-8 text-gray-400 mb-8 leading-relaxed text-base md:text-lg mt-10">
            <p>
              Technology companies rely heavily on online platforms to showcase services, demonstrate expertise, and attract potential clients. A professional digital strategy helps businesses stand out in a crowded market.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Key Benefits include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Increased online visibility and lead generation", i: Globe },
                     { t: "Strong brand positioning and authority", i: ShieldCheck },
                     { t: "Improved communication with clients", i: MessageSquare },
                     { t: "Professional presentation of solutions", i: Layout },
                     { t: "Higher search engine rankings", i: Search },
                     { t: "Better engagement with target audiences", i: Users }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl text-center">
              A powerful digital presence helps tech companies build trust and grow faster.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: WEBSITE SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Tech Website Development Services</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "IT Company Design", d: "Professional websites to showcase IT services, case studies, and business solutions.", i: Briefcase },
              { t: "SaaS Platforms", d: "Custom platforms designed to present software products, subscriptions, and offerings.", i: Layers },
              { t: "Startup Products", d: "High-conversion websites for startups launching new digital products or apps.", i: Rocket },
              { t: "Web Application Dev", d: "Secure and scalable web applications tailored to business requirements.", i: Code },
              { t: "Responsive Design", d: "Optimized layouts that work seamlessly across all devices and screen sizes.", i: Smartphone }
            ].map((step, i) => (
              <div key={i} className="p-8 bg-[#111] border border-white/10 rounded-3xl group hover:border-primary transition-colors">
                <step.i size={32} className="text-secondary mb-6" />
                <h3 className="text-xl font-bold text-white mb-4 uppercase">{step.t}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION 4: MARKETING SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Digital Marketing for Technology Industry</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left mt-10">
            {[
              { t: "SEO for Tech", d: "Increase rankings for tech and software keywords.", i: Search },
              { t: "PPC & Google Ads", d: "Targeted lead generation for technology services.", i: Zap },
              { t: "Technical Blog Writing", d: "Content marketing that demonstrates technical expertise.", i: PenTool },
              { t: "Social Media Marketing", d: "Building brand awareness for modern tech brands.", i: Share2 },
              { t: "LinkedIn B2B", d: "Specific strategies for B2B technology companies.", i: Linkedin },
              { t: "SaaS Lead Gen", d: "Campaigns focused on converting visitors into SaaS clients.", i: Target }
            ].map((feat, i) => (
              <div key={i} className="p-8 bg-white/5 border border-white/10 rounded-[2rem] flex items-start gap-6 group hover:bg-white/10 transition-colors">
                <feat.i className="text-primary shrink-0" size={28} />
                <div>
                   <h4 className="text-lg font-black uppercase text-white mb-2 tracking-wide">{feat.t}</h4>
                   <p className="text-xs text-gray-500 leading-relaxed uppercase font-bold tracking-widest">{feat.d}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-12 text-gray-300 text-lg font-bold italic uppercase tracking-wider">
             Our marketing strategies focus on increasing website traffic and converting visitors into clients.
          </p>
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
                      "Business Analysis – Understand your tech products and target market",
                      "Strategy Planning – Develop website and digital marketing plan",
                      "Design & Development – Build scalable technology platforms",
                      "SEO Optimization – Improve online visibility and rankings",
                      "Marketing Execution – Promote services to targeted audiences",
                      "Performance Monitoring – Analyze traffic, leads, and campaign performance"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Tech Businesses We Serve</h2>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { t: "IT Service Providers", i: Briefcase },
                      { t: "Software Development", i: Code },
                      { t: "SaaS Platforms", i: Database },
                      { t: "Mobile App Dev", i: Smartphone },
                      { t: "Technology Startups", i: Rocket },
                      { t: "Digital Product Companies", i: Laptop }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-primary/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">Every solution is customized to meet the specific needs of the industry.</p>
              </div>
           </div>
        </div>

        {/* --- SECTION 6: WHY CHOOSE US --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
           <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white">Benefits of Choosing SoftwareBazar</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {[
                { t: "IT & Software Industry Expertise", i: ShieldCheck },
                { t: "SEO-Friendly & High Performance", i: TrendingUp },
                { t: "Lead Generation Focused Strategies", i: Target },
                { t: "Scalable & Secure Platforms", i: Settings },
                { t: "Affordable Digital Solutions", i: Zap },
                { t: "Transparent Reporting & Analytics", i: BarChart3 }
              ].map((item, i) => (
                <div key={i} className="p-6 bg-black border border-white/5 rounded-2xl flex gap-4 items-center">
                   <item.i className="text-green-500 shrink-0" size={24} />
                   <p className="text-sm font-black uppercase text-gray-400">{item.t}</p>
                </div>
              ))}
           </div>
           <p className="mt-12 text-gray-300 text-lg font-bold italic uppercase tracking-wider">
              Innovative solutions that help technology businesses reach global audiences.
           </p>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white leading-tight">Scale Your Technology Business Today</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             A professional digital presence is essential for tech companies looking to compete globally. With SoftwareBazar, you can showcase solutions effectively, attract more clients, and increase conversions.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Start My Global Expansion <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default TechnologyServices;