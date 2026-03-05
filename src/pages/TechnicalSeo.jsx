import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Every icon variable used in the JSX below is explicitly defined here.
import { 
  Settings, ShieldCheck, Activity, Search, CheckCircle2, ArrowRight, 
  Smartphone, Database, Layout, Globe, FileText, Code, 
  BarChart3, Zap, ShoppingCart, GraduationCap, HeartPulse, 
  Building2, Briefcase, Rocket, Lock, Link as LinkIcon, Cpu,
  TrendingUp // Fixed: Added missing import that caused ReferenceError
} from "lucide-react";
import { Link } from "react-router-dom";

const TechnicalSeo = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Technical SEO Services | Top SEO Company in Noida – SoftwareBazar" 
        description="SoftwareBazar offers advanced Technical SEO Services in Delhi NCR and Noida to ensure your website is optimized for performance, speed, and indexing." 
        url="technical-seo-services" 
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Poppins']">
        
        {/* --- SECTION 1: HERO --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-24">
          
          <div className="mb-24 text-center">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }} 
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight"
            >
              Technical SEO <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Services in Noida</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
              <div>
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  A strong website foundation is essential for better search engine rankings and improved online visibility. SoftwareBazar offers advanced Technical SEO Services in Delhi NCR and Noida to ensure your website is optimized for performance, speed, indexing, and search engine crawling.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  As a Top SEO Company in Noida, we focus on improving your website’s technical structure so that search engines can easily understand and rank your content. From site speed optimization to fixing technical errors, our team ensures your website performs efficiently and delivers a seamless user experience.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Optimize My Website <ArrowRight size={18} />
                </Link>
              </div>

              <motion.div 
                 initial={{ opacity: 0, x: 30 }} 
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="relative"
              >
                 <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                    <img 
                      src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2026&auto=format&fit=crop" 
                      alt="Technical SEO Architecture" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Cpu size={16} className="text-primary" /> Core Web Vitals
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-[10px] text-green-500 font-bold uppercase">Optimized</span>
                          </div>
                       </div>
                       <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "99%" }}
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

          {/* --- SECTION 2: IMPORTANCE --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Why Technical SEO Is Important for Your Website
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              Even with great content and keywords, a website cannot rank well if technical issues exist. Technical SEO improves website performance, structure, and search engine compatibility.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest">Key benefits include:</h3>
               <div className="grid md:grid-cols-2 gap-6">
                  {[
                     { t: "Improve website loading speed and performance", i: Zap },
                     { t: "Enhance search engine crawling and indexing", i: Search },
                     { t: "Fix broken links and technical errors", i: LinkIcon },
                     { t: "Strengthen website security and structure", i: Lock },
                     { t: "Improve user experience and navigation", i: Layout },
                     { t: "Increase organic search rankings and visibility", i: TrendingUp }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm md:text-base font-medium">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl">
              Our Technical SEO Services in Noida and Delhi NCR help businesses build a strong digital foundation for long-term SEO success.
            </p>
          </div>

          {/* --- SECTION 3: STRATEGY --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Technical SEO Strategy
          </h2>
          <p className="text-center text-gray-400 mb-16 max-w-4xl mx-auto text-lg">
             SoftwareBazar follows a structured approach to ensure your website is fully optimized from a technical perspective.
          </p>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <BarChart3 size={32} className="text-secondary" /> Comprehensive Website Audit
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We analyze your website structure, speed, code quality, and technical performance to identify improvement opportunities.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Zap size={32} className="text-primary" /> Website Speed Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We optimize images, scripts, and server performance to ensure fast loading times across devices.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Smartphone size={32} className="text-secondary" /> Mobile Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We make sure your website is mobile-friendly and responsive for better rankings and user experience.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Settings size={32} className="text-primary" /> Technical Error Fixing
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our team identifies and resolves issues such as broken links, crawl errors, duplicate content, and indexing problems.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Code size={32} className="text-secondary" /> Structured Data & Schema Implementation
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We implement structured data to help search engines understand your website content more effectively.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <ShieldCheck size={32} className="text-primary" /> Security & HTTPS Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We enhance website security through SSL implementation and technical best practices.</p>
              </div>
          </div>

          {/* --- SECTION 4: FEATURES --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
             <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white text-center">Features of Our Technical SEO Services</h2>
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { t: "Complete Technical Website Audit", i: BarChart3 },
                  { t: "Website Speed Optimization", i: Zap },
                  { t: "Mobile-Friendly Optimization", i: Smartphone },
                  { t: "XML Sitemap & Robots.txt Setup", i: FileText },
                  { t: "Schema Markup Implementation", i: Code },
                  { t: "Crawl Error Fixing", i: Settings },
                  { t: "URL Structure Optimization", i: Globe },
                  { t: "Core Web Vitals Improvement", i: Activity },
                  { t: "Indexing & Search Console Setup", i: Search },
                  { t: "Technical SEO Performance Reporting", i: BarChart3 }
                ].map((item, i) => (
                   <div key={i} className="flex flex-col items-center gap-4 p-6 bg-black/40 border border-white/5 rounded-2xl text-center group hover:border-primary/50 transition-colors">
                      <item.i className="text-primary" size={28} />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300">{item.t}</span>
                   </div>
                ))}
             </div>
             <p className="mt-12 text-center text-gray-400 font-medium italic">Our technical SEO solutions help businesses across Delhi NCR, Noida, and India improve website performance and search engine rankings.</p>
          </div>

          {/* --- SECTION 5: WHY CHOOSE US & INDUSTRIES --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Why Choose SoftwareBazar for Technical SEO?</h2>
                <div className="space-y-4">
                   {[
                     "Experienced SEO specialists with technical expertise",
                     "Customized SEO strategies based on business goals",
                     "Advanced tools for website analysis and optimization",
                     "Transparent reporting and performance tracking",
                     "Focus on long-term SEO growth",
                     "Affordable SEO Packages in Delhi for all business sizes",
                     "Proven track record in improving search visibility"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">We help businesses build technically strong websites that rank higher and perform better.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Industries We Serve</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {[
                     { t: "E-commerce & Online Stores", i: ShoppingCart },
                     { t: "IT & Software Companies", i: Code },
                     { t: "Educational Institutes", i: GraduationCap },
                     { t: "Healthcare & Medical", i: HeartPulse },
                     { t: "Real Estate Businesses", i: Building2 },
                     { t: "Service-Based Companies", i: Briefcase },
                     { t: "Startups & Agencies", i: Rocket },
                     { t: "Corporate Websites", i: Globe }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-gray-300 text-sm font-bold uppercase">
                         <item.i size={18} className="text-secondary shrink-0" />
                         <span>{item.t}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">Every industry requires a strong technical foundation, and we customize strategies accordingly.</p>
             </div>
          </div>

          {/* --- SECTION 6: BENEFITS --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white text-center">Benefits of Professional Technical SEO</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
               {[
                  "Improve website structure and performance",
                  "Increase search engine visibility",
                  "Reduce technical errors and downtime",
                  "Enhance website usability and navigation",
                  "Support overall SEO and digital marketing strategies",
                  "Achieve sustainable and long-term growth"
               ].map((text, i) => (
                  <div key={i} className="p-6 bg-black/40 rounded-2xl border border-white/5 flex gap-4 items-start">
                     <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                     <p className="text-sm font-bold uppercase text-gray-400">{text}</p>
                  </div>
               ))}
            </div>
            <p className="mt-12 text-center text-gray-300 text-lg font-bold italic">Technical SEO ensures your website is fully optimized to support your marketing and business objectives.</p>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)]">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started Today</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              Strengthen your website’s foundation with SoftwareBazar’s Technical SEO Services in Delhi NCR. Our professional technical optimization improves rankings, website performance, and user experience.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base font-black">
              Audit My Site <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default TechnicalSeo;