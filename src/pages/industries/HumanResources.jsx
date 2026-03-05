import React, { useEffect } from "react";
import SEO from '../../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  Users, Briefcase, Activity, ShieldCheck, TrendingUp, MessageSquare, 
  Globe, Search, Layout, Smartphone, Database, Laptop, Code, 
  Linkedin, Target, Layers, Rocket, RefreshCw, CheckCircle2, 
  ArrowRight, Zap, Building2, PenTool, Megaphone, UserPlus, Settings
} from "lucide-react";
import { Link } from "react-router-dom";

const HRServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Human Resource Website Development & Digital Marketing Services | Recruitment Marketing – SoftwareBazar" 
        description="SoftwareBazar provides professional HR website development and digital marketing services in Delhi NCR and Noida to help recruitment agencies generate leads." 
        url="hr-website-digital-marketing-services" 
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
            HR Website <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">& Recruitment Marketing</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                In today’s competitive hiring environment, HR companies, recruitment agencies, and staffing firms need a strong digital presence to attract employers and job seekers. At SoftwareBazar, we provide professional human resource website development and digital marketing services in Delhi NCR and Noida designed to help HR businesses generate leads and streamline recruitment.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Our expert team creates modern recruitment websites and implements strategic digital marketing campaigns that help HR companies showcase services, post job openings, and connect with the right talent efficiently.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Enhance My HR Brand <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.pexels.com/photos/5922540/pexels-photo-5922540.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                    alt="HR Digital Solutions and Recruitment Management" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <Users size={16} className="text-primary" /> Talent Portal
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Recruitment Live</span>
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
            Importance of Digital Solutions for HR
          </h2>
          <div className="space-y-8 text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
            <p>
              A professional website and strong digital marketing strategy help recruitment agencies attract both clients and candidates. Online platforms allow HR businesses to manage job listings, automate processes, and improve communication.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Key Benefits include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Increased inquiries and applications", i: UserPlus },
                     { t: "Professional online brand presence", i: ShieldCheck },
                     { t: "Easy job posting and management", i: Layout },
                     { t: "Improved search engine visibility", i: Search },
                     { t: "Better candidate communication", i: MessageSquare },
                     { t: "Automated recruitment processes", i: Activity }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl text-center mt-8">
              A strong digital presence helps HR companies expand their reach and improve hiring efficiency.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: WEB DEVELOPMENT SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">HR Website Development Services</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "Recruitment Design", d: "Professional websites to showcase HR services, recruitment solutions, and company profiles.", i: Briefcase },
              { t: "Job Portal Dev", d: "Custom portals with advanced search filters, application forms, and candidate dashboards.", i: Globe },
              { t: "HRMS Systems", d: "Digital solutions for managing employee records, recruitment workflows, and HR processes.", i: Database },
              { t: "Corporate Websites", d: "Modern company websites highlighting HR consulting, outsourcing, and recruitment services.", i: Laptop },
              { t: "Mobile Platforms", d: "Responsive websites optimized for mobile users to improve accessibility and engagement.", i: Smartphone }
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
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-center text-white">Digital Marketing for HR Industry</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
              {[
                { t: "SEO for Recruitment", d: "Improve rankings for HR keywords.", i: Search },
                { t: "LinkedIn Marketing", d: "Strategies for B2B HR companies.", i: Linkedin },
                { t: "PPC & Google Ads", d: "Targeted lead generation campaigns.", i: Target },
                { t: "Social Media Marketing", d: "For recruitment promotion.", i: Megaphone },
                { t: "Content & Blog Writing", d: "Expertise on HR topics.", i: PenTool },
                { t: "Employer Branding", d: "Building brand authority.", i: ShieldCheck }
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
                      "Business Analysis – Understand services and audience",
                      "Strategy Planning – Develop marketing roadmap",
                      "Design & Development – Create modern platforms",
                      "SEO Optimization – Improve search rankings",
                      "Marketing Execution – Promote job listings",
                      "Performance Tracking – Analyze engagement"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">HR Businesses We Serve</h2>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { t: "Recruitment Agencies", i: Users },
                      { t: "Staffing Companies", i: Building2 },
                      { t: "HR Consulting Firms", i: Settings },
                      { t: "Corporate HR Depts", i: Briefcase },
                      { t: "Job Portal Platforms", i: Layers },
                      { t: "Talent Management", i: Rocket }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-primary/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">Every HR solution is customized based on industry requirements.</p>
              </div>
           </div>
        </div>

        {/* --- SECTION 6: WHY CHOOSE US --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
           <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white">Why Choose SoftwareBazar for HR?</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {[
                "Expertise in recruitment and HR digital solutions",
                "SEO-friendly HR website design",
                "Lead generation focused marketing strategies",
                "Automated recruitment tools integration",
                "Affordable HR digital solutions in India",
                "Transparent performance reporting"
              ].map((text, i) => (
                <div key={i} className="p-6 bg-black border border-white/5 rounded-2xl flex gap-4 items-center">
                   <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                   <p className="text-sm font-black uppercase text-gray-400">{text}</p>
                </div>
              ))}
           </div>
           <p className="mt-12 text-gray-300 text-lg font-bold italic uppercase tracking-wider">
              We help HR businesses grow faster by improving online visibility and recruitment efficiency.
           </p>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white leading-tight">Grow Your HR Business Today</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             A professional digital presence is essential for HR companies looking to expand and streamline recruitment. With SoftwareBazar, you can increase visibility, improve candidate engagement, and generate more opportunities.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Start My HR Transformation <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default HRServices;