import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
import { 
  Search, TrendingUp, BarChart3, Globe, ShieldCheck, 
  CheckCircle2, ArrowRight, MapPin, Link as LinkIcon, 
  Settings, Layout, Rocket, ShoppingBag, Building2, 
  Users, DollarSign, Award, Zap, FileText, Target
} from "lucide-react";
import { Link } from "react-router-dom";

const SeoServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="SEO Services in Delhi & Noida | Top SEO Company | SoftwareBazar" 
        description="SoftwareBazar provides comprehensive search engine optimization services in Delhi NCR and Noida to help your business rank higher and attract targeted traffic." 
        url="seo-services" 
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Poppins']">
        
        {/* --- SECTION 1: HERO --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-24">
          <div className="mb-24">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }} 
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight text-center"
            >
              SEO Services <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">in Delhi & Noida</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  In the digital era, your website is the backbone of your business. But without proper visibility, even the most beautifully designed website can go unnoticed. That’s where SoftwareBazar, a top SEO company in Noida, comes in. We provide comprehensive search engine optimization services in Delhi NCR and Noida to help your business rank higher, attract targeted traffic, and achieve sustainable growth.
                </p>
                <p className="text-gray-400 mb-10 leading-relaxed text-base">
                  Our team of experienced SEO professionals combines technical expertise, content strategy, and analytics to deliver measurable results for businesses of all sizes. From startups to enterprises, we craft custom SEO strategies designed to improve online visibility, increase leads, and maximize ROI.
                </p>
                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Start My Growth <ArrowRight size={18} />
                </Link>
              </div>

              <motion.div 
                 initial={{ opacity: 0, x: 30 }} 
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="relative"
              >
                 <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                    <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" alt="SEO Analytics" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3 text-sm font-bold text-white uppercase"><div className="flex items-center gap-2"><TrendingUp size={16} className="text-primary" /> Traffic Analytics</div><span className="text-green-500">Live</span></div>
                       <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden"><motion.div initial={{ width: 0 }} whileInView={{ width: "94%" }} transition={{ duration: 1.5 }} className="h-full bg-secondary rounded-full" /></div>
                    </div>
                 </div>
              </motion.div>
            </div>
          </div>

          {/* --- SECTION 2: IMPORTANCE --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
             <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">What is SEO and Why Is It Important?</h2>
             <p className="text-gray-400 mb-10 text-lg leading-relaxed">
                Search Engine Optimization (SEO) is the process of optimizing your website to appear higher on search engine results pages (SERPs) for relevant queries. SEO is not just about ranking—it’s about attracting the right audience, enhancing user experience, and building brand credibility.
             </p>
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  { t: "Increased Visibility", d: "Higher rankings make your business discoverable by potential customers.", i: Search },
                  { t: "Targeted Traffic", d: "SEO attracts users who are actively searching for your products or services.", i: Target },
                  { t: "Cost-Effective Marketing", d: "Unlike paid ads, organic traffic is free and sustainable.", i: DollarSign },
                  { t: "Brand Authority", d: "Websites that rank high are trusted by users and search engines alike.", i: Award },
                  { t: "Long-Term Growth", d: "A well-optimized website continues to attract leads long after optimization.", i: BarChart3 }
                ].map((item, i) => (
                   <div key={i} className="p-6 bg-black/40 rounded-2xl border border-white/5">
                      <item.i className="text-primary mb-4" size={28} />
                      <h3 className="text-white font-bold mb-2 uppercase text-sm tracking-widest">{item.t}</h3>
                      <p className="text-gray-400 text-sm">{item.d}</p>
                   </div>
                ))}
             </div>
          </div>

          {/* --- SECTION 3: CORE SERVICES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">Our SEO Services in Delhi NCR & Noida</h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4"><Search size={32} className="text-secondary" /> 1. SEO Audit & Website Analysis</h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We start every project with a thorough SEO audit, analyzing your website for technical issues, content gaps, backlink quality, and competitor performance. This helps us identify opportunities to improve rankings and create a strategic roadmap for your SEO campaign.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4"><Layout size={32} className="text-primary" /> 2. On-Page SEO Optimization</h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed mb-6">On-page SEO is critical for search engines to understand your website content. Our team optimizes:</p>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 pl-12">
                   {["Meta titles and descriptions for better CTR", "Headings (H1, H2, H3) for structure", "Keyword placement for maximum relevance", "Internal linking to improve navigation", "Image optimization for faster loading"].map((li, i) => (
                      <div key={i} className="flex items-center gap-3 text-gray-300 text-sm font-medium"><CheckCircle2 size={16} className="text-secondary shrink-0" /> {li}</div>
                   ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4"><LinkIcon size={32} className="text-secondary" /> 3. Off-Page SEO & Link Building</h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed mb-4">Off-page SEO is all about building authority and trust. We focus on:</p>
                <div className="space-y-3 pl-12 text-gray-400 text-sm">
                   <p>• Acquiring high-quality backlinks from reputable sources</p>
                   <p>• Leveraging guest posting and outreach for brand mentions</p>
                   <p>• Building a strong online reputation through digital PR</p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4"><MapPin size={32} className="text-primary" /> 4. Local SEO Services</h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed mb-4">For businesses targeting Delhi NCR, Noida, or nearby regions, local SEO is crucial.</p>
                <div className="grid md:grid-cols-2 gap-4 pl-12">
                   {["Google My Business optimization", "Local citations and directory submissions", "Location-specific keywords and content", "Review management to enhance credibility"].map((li, i) => (
                      <div key={i} className="flex items-center gap-3 text-gray-300 text-sm font-medium"><MapPin size={16} className="text-secondary shrink-0" /> {li}</div>
                   ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4"><Settings size={32} className="text-secondary" /> 5. Technical SEO</h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed mb-4">A technically sound website is essential for SEO success. We ensure your website is optimized for:</p>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 pl-12">
                   {["Page speed and performance", "Mobile responsiveness", "Secure HTTPS integration", "Crawlability and indexability", "Structured data and schema markup"].map((li, i) => (
                      <div key={i} className="flex items-center gap-3 text-gray-300 text-sm font-medium"><Settings size={16} className="text-primary shrink-0" /> {li}</div>
                   ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4"><FileText size={32} className="text-primary" /> 6. Content Marketing for SEO</h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed mb-4">Content is king in SEO. Our strategies focus on creating high-quality, keyword-rich content. We develop:</p>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 pl-12">
                   {["Blog posts", "Landing pages", "Case studies", "Multimedia content"].map((li, i) => (
                      <div key={i} className="flex items-center gap-3 text-gray-300 text-sm font-bold bg-white/5 p-4 rounded-xl">{li}</div>
                   ))}
                </div>
              </div>
          </div>

          {/* --- SECTION 4: WHY CHOOSE US & BENEFITS --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Why Choose SoftwareBazar?</h2>
                <div className="space-y-6">
                   {[
                     { t: "Experienced SEO Experts", d: "Our team has years of experience in on-page, off-page, and technical SEO." },
                     { t: "Affordable SEO Packages", d: "We provide affordable SEO packages in India that give maximum ROI." },
                     { t: "Customized Strategies", d: "Every business is unique; we craft strategies that align with your goals." },
                     { t: "Transparent Reporting", d: "Regular reports to track performance, keywords, and traffic growth." },
                     { t: "Ethical SEO Practices", d: "We follow white-hat techniques that ensure sustainable results." }
                   ].map((item, i) => (
                      <div key={i} className="flex gap-4">
                         <CheckCircle2 className="text-secondary shrink-0" size={24} />
                         <div><h4 className="text-white font-bold text-sm uppercase mb-1">{item.t}</h4><p className="text-gray-400 text-sm">{item.d}</p></div>
                      </div>
                   ))}
                </div>
             </div>

             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Benefits of Professional SEO</h2>
                <div className="space-y-6">
                   {[
                     { t: "Higher Rankings", d: "Appear above competitors for target keywords." },
                     { t: "Targeted Lead Generation", d: "Attract users actively searching for your services." },
                     { t: "Improved User Experience", d: "SEO enhances speed, navigation, and accessibility." },
                     { t: "Brand Awareness & Credibility", d: "Higher rankings establish your authority." },
                     { t: "Long-Term Digital Presence", d: "Unlike paid ads, SEO delivers sustainable growth." }
                   ].map((item, i) => (
                      <div key={i} className="flex gap-4">
                         <Rocket className="text-primary shrink-0" size={24} />
                         <div><h4 className="text-white font-bold text-sm uppercase mb-1">{item.t}</h4><p className="text-gray-400 text-sm">{item.d}</p></div>
                      </div>
                   ))}
                </div>
             </div>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with SoftwareBazar</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-4xl mx-auto leading-relaxed">
              Looking for a top SEO company in Noida that provides affordable SEO packages in India? SoftwareBazar delivers expert SEO solutions that improve rankings, attract high-quality traffic, and boost business growth.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Start Your Campaign <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default SeoServices;