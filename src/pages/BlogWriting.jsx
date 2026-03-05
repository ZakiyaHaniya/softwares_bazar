import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  PenTool, Search, TrendingUp, Users, ShieldCheck, MessageSquare, 
  Target, BarChart3, Globe, Code, FileText, CheckCircle2, ArrowRight, 
  ShoppingCart, Building2, GraduationCap, HeartPulse, Briefcase, 
  Rocket, Zap, Layout, Settings, BookOpen, Share2, Edit3, UploadCloud
} from "lucide-react";
import { Link } from "react-router-dom";

const BlogWritingServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Professional Blog Writing Services | Content Writing Company in Noida – SoftwareBazar" 
        description="SoftwareBazar provide professional blog writing services in Delhi NCR designed to help businesses grow through SEO-friendly and engaging content." 
        url="blog-writing-services" 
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
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Blog Writing Services</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                High-quality blog content is one of the most powerful ways to improve search engine rankings, build brand authority, and attract targeted customers. At SoftwareBazar, we provide professional blog writing services in Delhi NCR designed to help businesses grow through SEO-friendly and engaging content.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Our experienced content writers create informative, keyword-optimized blog posts that drive organic traffic, increase website visibility, and connect your brand with the right audience. Whether you run a startup, ecommerce business, or corporate website, our blog writing solutions help you build trust and improve online performance.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Start My Blog Today <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.pexels.com/photos/262508/pexels-photo-262508.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                    alt="Professional Blog Content Writing" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <PenTool size={16} className="text-primary" /> Editor Active
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">SEO Optimized</span>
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

        <hr className="border-white/5 my-12" />

        {/* --- SECTION 2: IMPORTANCE --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Why Blog Writing Is Important for Your Business
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed text-left">
            <p>
              Blog writing is more than just publishing articles — it’s a strategic way to educate customers, improve SEO, and generate leads. Well-written blogs help your website rank higher on Google, bring consistent organic traffic, and strengthen your brand’s online presence.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">With our services, businesses can:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Improve search engine rankings", i: Search },
                     { t: "Increase website traffic organically", i: TrendingUp },
                     { t: "Establish authority in their industry", i: ShieldCheck },
                     { t: "Educate customers through content", i: BookOpen },
                     { t: "Support social and email campaigns", i: Share2 },
                     { t: "Generate more leads and conversions", i: Target }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl text-center">
              Regular blog updates also signal search engines that your website is active and relevant.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Blog Writing Services</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "SEO Blog Writing", d: "We create keyword-optimized blog posts that improve rankings and attract targeted traffic from search engines.", i: Search },
              { t: "Industry-Specific Content", d: "Our writers produce blogs for technology, business, education, healthcare, and ecommerce.", i: Briefcase },
              { t: "Informational Blogs", d: "We write informative articles that answer customer questions and build trust with your audience.", i: BookOpen },
              { t: "Marketing Blogs", d: "Boost your products or services with engaging promotional blog posts that encourage user action.", i: Zap },
              { t: "Long-term Strategy", d: "We develop consistent blog content strategies to support your website’s long-term growth.", i: TrendingUp }
            ].map((step, i) => (
              <div key={i} className="p-8 bg-[#111] border border-white/10 rounded-3xl group hover:border-primary transition-colors">
                <step.i size={32} className="text-secondary mb-6" />
                <h3 className="text-xl font-bold text-white mb-4 uppercase">{step.t}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION 4: PROCESS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 rounded-[3rem] border border-white/10">
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-center text-white">Our Writing Process</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Keyword Research", d: "Identify relevant and high-ranking keywords.", i: Search },
                { t: "Topic Planning", d: "Create content ideas aligned with business goals.", i: Layout },
                { t: "Content Writing", d: "Develop engaging, SEO-friendly blogs.", i: PenTool },
                { t: "On-Page Optimization", d: "Apply proper headings, keywords, and formatting.", i: Code },
                { t: "Content Review", d: "Proofreading and editing for quality.", i: Edit3 },
                { t: "Publishing Support", d: "Assistance with uploading and optimizing posts.", i: UploadCloud }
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

        {/* --- SECTION 5: WHY CHOOSE US & INDUSTRIES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-left">
           <div className="grid lg:grid-cols-2 gap-16">
              <div>
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
                    Why Choose SoftwareBazar?
                 </h2>
                 <div className="space-y-4">
                    {[
                      "Professional and experienced content writers",
                      "SEO-optimized blog writing services",
                      "Engaging and reader-friendly content",
                      "Industry-specific expertise",
                      "Improved website rankings and traffic",
                      "Affordable blog writing services in India",
                      "Content aligned with marketing strategy"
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
                      { t: "Digital Marketing & IT", i: Code },
                      { t: "Ecommerce & Online Stores", i: ShoppingCart },
                      { t: "Real Estate & Construction", i: Building2 },
                      { t: "Education & Coaching", i: GraduationCap },
                      { t: "Healthcare & Wellness", i: HeartPulse },
                      { t: "Local Business & Startups", i: Rocket }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-primary/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">No matter your industry, our content is tailored to match your audience.</p>
              </div>
           </div>
        </div>

        {/* --- SECTION 6: BENEFITS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
           <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white">Benefits of Strategic Blogs</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {[
                "Improved Search Engine Rankings",
                "Increased Website Traffic",
                "Strong Brand Authority",
                "Higher Audience Engagement",
                "Better Lead Generation",
                "Long-Term Digital Marketing Success"
              ].map((text, i) => (
                <div key={i} className="p-6 bg-black border border-white/5 rounded-2xl flex gap-4 items-center">
                   <Zap className="text-green-500 shrink-0" size={24} />
                   <p className="text-sm font-black uppercase text-gray-400 leading-tight">{text}</p>
                </div>
              ))}
           </div>
           <p className="mt-12 text-gray-300 text-lg font-bold italic uppercase tracking-wider">
              Professional blog writing helps businesses build trust and connect with their audience effectively.
           </p>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Grow Your Presence with Strategic Content</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             Whether you need regular blog updates, SEO content, or industry-specific articles, our blog writing services in Delhi NCR help your brand grow through impactful storytelling. Partner with SoftwareBazar to establish a strong digital presence today.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Launch My Content Strategy <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default BlogWritingServices;