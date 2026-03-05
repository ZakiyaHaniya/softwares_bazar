import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  Search, Zap, Settings, ShieldCheck, Activity, TrendingUp, 
  BarChart3, Link as LinkIcon, Layout, PieChart, Globe, FileText, 
  CheckCircle2, ArrowRight, ShoppingCart, Code, GraduationCap, 
  HeartPulse, Building2, Briefcase, Rocket, Smartphone, Target,
  MousePointer2, ClipboardCheck
} from "lucide-react";
import { Link } from "react-router-dom";

const SeoAudit = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="SEO Audit Services | Website SEO Audit Company in Noida – Software Bazar" 
        description="Software Bazar provides advanced SEO Audit Services in Delhi NCR and Noida to analyze website performance and create data-driven growth strategies." 
        url="seo-audit-services" 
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
            SEO Audit <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Services in Noida</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                An SEO audit is the foundation of every successful digital marketing strategy. At Software Bazar, we provide advanced SEO Audit Services in Delhi NCR and Noida to analyze your website performance, identify issues, and create data-driven strategies that improve rankings and online visibility.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                As a trusted Website SEO Audit Company in Noida, we examine all key aspects of your website including technical SEO, on-page optimization, content structure, keyword performance, backlinks, and user experience. Our detailed audit reports help businesses understand their current SEO status and provide actionable insights for growth.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Whether your website is new or already established, our SEO audits help you identify opportunities to improve traffic, performance, and search engine rankings.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Get My Free Audit <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2026&auto=format&fit=crop" 
                    alt="SEO Audit Analysis Dashboard" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <ClipboardCheck size={16} className="text-primary" /> Audit Scanning
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Deep Scan Active</span>
                     </div>
                     <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: "100%" }} transition={{ duration: 2.5 }} className="h-full bg-secondary rounded-full" />
                     </div>
                  </div>
               </div>
               <div className="absolute -inset-6 bg-primary/20 blur-3xl -z-10 rounded-full opacity-40 animate-pulse" />
            </motion.div>
          </div>
        </div>

        {/* --- SECTION 2: IMPORTANCE --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Why SEO Audit Is Important for Your Website
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed text-left">
            <p>
              Without a proper SEO audit, businesses may struggle with hidden technical issues, poor keyword targeting, or weak website performance. A professional audit helps identify problems that affect rankings and online growth.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Key benefits include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Identify technical SEO issues", i: ShieldCheck },
                     { t: "Improve website performance and speed", i: Zap },
                     { t: "Optimize on-page SEO structure", i: Layout },
                     { t: "Analyze keyword rankings and traffic", i: Search },
                     { t: "Improve search engine visibility", i: Globe },
                     { t: "Strengthen digital marketing strategy", i: Target }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl text-center">
              Our SEO audit services in India help businesses build a strong foundation for long-term success.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: PROCESS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">Our SEO Audit Process</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12">
            {[
              { t: "Technical SEO Analysis", d: "We examine website structure, crawling errors, mobile responsiveness, page speed, indexing, and security.", i: Settings },
              { t: "On-Page SEO Review", d: "Our team analyzes meta tags, headings, content structure, internal linking, and keyword placement.", i: Search },
              { t: "Keyword & Competitor Analysis", d: "We evaluate current rankings, search opportunities, and competitor strategies to identify improvements.", i: BarChart3 },
              { t: "Backlink Profile Audit", d: "We review your website’s backlink quality, authority, and potential spam links affecting rankings.", i: LinkIcon },
              { t: "Performance & Analytics Review", d: "We analyze traffic sources, engagement metrics, and behavior to understand improvement areas.", i: PieChart }
            ].map((step, i) => (
              <div key={i} className="p-8 bg-[#111] border border-white/10 rounded-3xl group hover:border-primary transition-colors">
                <step.i size={32} className="text-secondary mb-6" />
                <h3 className="text-xl font-bold text-white mb-4 uppercase">{step.t}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION 4: FEATURES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 rounded-[3rem] border border-white/10">
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-center text-white">Features of Our Services</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Complete Technical SEO Audit", i: ClipboardCheck },
                { t: "On-Page Optimization Analysis", i: Search },
                { t: "Website Speed & Performance Check", i: Zap },
                { t: "Keyword Ranking Evaluation", i: BarChart3 },
                { t: "Backlink Profile Analysis", i: LinkIcon },
                { t: "Competitor SEO Analysis", i: Activity },
                { t: "Mobile Optimization Review", i: Smartphone },
                { t: "Core Web Vitals & UX Analysis", i: MousePointer2 },
                { t: "SEO Action Plan & Recommendations", i: FileText }
              ].map((feat, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl text-center group hover:bg-black transition-colors">
                  <feat.i className="text-primary mx-auto mb-4" size={28} />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">{feat.t}</span>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-gray-500 font-medium italic uppercase tracking-widest text-xs">
              These services help businesses across Delhi NCR, Noida, and India improve website performance.
            </p>
          </div>
        </div>

        {/* --- SECTION 5: WHY CHOOSE US --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
            Why Choose Software Bazar for SEO Audit?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Experienced SEO Specialists",
              "Advanced SEO Analysis Tools",
              "Customized Audit Reports",
              "Actionable Optimization Strategies",
              "Transparent Reporting & Insights",
              "Affordable SEO Audit Solutions",
              "Expertise in Delhi NCR & Noida Market"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                 <CheckCircle2 size={20} className="text-primary shrink-0" />
                 <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-12 text-center text-secondary font-black uppercase tracking-widest text-xl">
             We focus on identifying real problems and providing practical solutions.
          </p>
        </div>

        {/* --- SECTION 6: INDUSTRIES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
           <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
              <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Industries We Serve</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                 {[
                   { t: "E-commerce", i: ShoppingCart },
                   { t: "IT & Software", i: Code },
                   { t: "Education", i: GraduationCap },
                   { t: "Healthcare", i: HeartPulse },
                   { t: "Real Estate", i: Building2 },
                   { t: "Corporate", i: Briefcase },
                   { t: "Startups", i: Rocket }
                 ].map((item, i) => (
                    <div key={i} className="flex flex-col items-center gap-3 text-gray-300 text-[10px] font-black uppercase text-center p-4 bg-white/5 rounded-2xl">
                       <item.i size={20} className="text-secondary" />
                       <span>{item.t}</span>
                    </div>
                 ))}
              </div>
              <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">Every website requires regular audits to stay competitive in search engine rankings.</p>
           </div>
        </div>

        {/* --- SECTION 7: BENEFITS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
           <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white text-center">Benefits of Professional SEO Audit</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "Improved Search Engine Rankings",
                "Better Website Performance",
                "Stronger Keyword Strategy",
                "Enhanced User Experience",
                "Increased Organic Traffic",
                "Data-Driven Marketing Decisions"
              ].map((text, i) => (
                <div key={i} className="p-6 bg-black border border-white/5 rounded-2xl flex gap-4 items-center">
                   <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                   <p className="text-sm font-black uppercase text-gray-400 leading-tight">{text}</p>
                </div>
              ))}
           </div>
           <p className="mt-12 text-center text-gray-300 text-lg font-bold italic uppercase tracking-wider">
              A professional SEO audit helps businesses identify opportunities and create effective growth strategies.
           </p>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)]">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with SEO Audit Today</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             Partner with Software Bazar, a trusted SEO Audit Company in Delhi NCR, to analyze and improve your website performance. Our expert SEO audits help businesses optimize for better rankings, increased traffic, and long-term online success.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Launch My Audit <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default SeoAudit;