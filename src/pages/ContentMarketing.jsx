import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  PenTool, Search, Target, Globe, FileText, Share2, BarChart3, Calendar, 
  Users, ShieldCheck, TrendingUp, Megaphone, CheckCircle2, ArrowRight, 
  ShoppingCart, Code, GraduationCap, HeartPulse, Building2, Briefcase, 
  Rocket, Layout, Zap, MessageSquare, Layers
} from "lucide-react";
import { Link } from "react-router-dom";

const ContentMarketing = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Content Marketing Services | Content Marketing Company in Noida – Software Bazar" 
        description="Software Bazar provides professional Content Marketing Services in Delhi NCR designed to help businesses grow through high-quality, SEO-optimized content." 
        url="content-marketing-services" 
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
            Content Marketing <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Services in Noida</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Content marketing is one of the most effective digital marketing strategies for building brand awareness, improving search engine rankings, and attracting potential customers. At Software Bazar, we provide professional Content Marketing Services in Delhi NCR designed to help businesses grow through high-quality, SEO-optimized, and engaging content.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                As a trusted Content Marketing Company in Noida, we focus on creating content that informs, engages, and converts your audience. Our strategies are built around understanding your target market, business goals, and industry trends to deliver content that strengthens your online presence and drives organic traffic.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Whether you need website content, blog articles, promotional material, or social media content, our team creates customized solutions that support long-term digital growth.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Start Creating Content <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2070&auto=format&fit=crop" 
                    alt="Content Marketing Strategy and Writing" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <PenTool size={16} className="text-primary" /> Storytelling
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Publishing Live</span>
                     </div>
                     <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: "97%" }} transition={{ duration: 1.5 }} className="h-full bg-secondary rounded-full" />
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
            Why Content Marketing Is Important for Business Growth
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed text-left">
            <p>
              High-quality content helps businesses communicate their message effectively while improving their visibility in search engines and digital platforms.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Key benefits include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Increase organic traffic and search rankings", i: TrendingUp },
                     { t: "Build brand authority and credibility", i: ShieldCheck },
                     { t: "Improve audience engagement and trust", i: Users },
                     { t: "Generate qualified leads and conversions", i: Target },
                     { t: "Support SEO and digital marketing strategies", i: Search },
                     { t: "Educate customers about products and services", i: MessageSquare }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl text-center">
              Our SEO content marketing services in India help businesses build strong digital identities through valuable content.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Content Marketing Services</h2>
          
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "Content Strategy Development", d: "We create customized content marketing strategies based on business goals, audience research, and keyword analysis.", i: Target },
              { t: "Website Content Creation", d: "Our team develops SEO-friendly website content that improves search visibility and enhances user experience.", i: Globe },
              { t: "Blog & Article Writing", d: "We produce informative blog posts and industry-related articles that attract organic traffic and engage readers.", i: FileText },
              { t: "SEO Content Writing", d: "We create keyword-optimized content that improves search engine rankings and supports your overall SEO strategy.", i: Search },
              { t: "Content Distribution & Promotion", d: "We help promote your content through digital channels to increase reach and audience engagement.", i: Share2 }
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
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { t: "SEO-Optimized Website Content", i: Globe },
                { t: "Blog Writing & Article Development", i: FileText },
                { t: "Brand Storytelling & Copywriting", i: PenTool },
                { t: "Content Planning & Editorial Calendar", i: Calendar },
                { t: "Keyword Research & Optimization", i: Search },
                { t: "Content Performance Analysis", i: BarChart3 },
                { t: "Industry-Specific Content Creation", i: Layers },
                { t: "Multi-Platform Content Strategy", i: Layout }
              ].map((feat, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl text-center group hover:bg-black transition-colors">
                  <feat.i className="text-primary mx-auto mb-4" size={28} />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">{feat.t}</span>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-gray-500 font-medium italic uppercase tracking-widest text-xs">
              These services help businesses across Delhi NCR, Noida, and India build strong digital marketing foundations.
            </p>
          </div>
        </div>

        {/* --- SECTION 5: WHY CHOOSE US & INDUSTRIES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-left">
           <div className="grid lg:grid-cols-2 gap-16">
              <div>
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
                    Why Choose Software Bazar for Content?
                 </h2>
                 <div className="space-y-4">
                    {[
                      "Experienced Content Writers & Marketing Experts",
                      "Customized Content Strategies",
                      "SEO-Focused Content Creation",
                      "Industry-Specific Research & Writing",
                      "Transparent Reporting & Performance Insights",
                      "Affordable Content Marketing Solutions",
                      "Expertise in Delhi NCR & Noida Markets"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                 </div>
                 <p className="mt-8 text-primary font-black uppercase tracking-widest text-lg italic">
                    We create content that not only informs your audience but also drives measurable business results.
                 </p>
              </div>
              <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Industries We Serve</h2>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { t: "E-commerce & Retail", i: ShoppingCart },
                      { t: "IT & Software", i: Code },
                      { t: "Education & Training", i: GraduationCap },
                      { t: "Healthcare & Medical", i: HeartPulse },
                      { t: "Real Estate Businesses", i: Building2 },
                      { t: "Corporate & Startups", i: Rocket },
                      { t: "Service-Based", i: Briefcase }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-primary/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">Each content strategy is tailored to industry-specific needs and marketing objectives.</p>
              </div>
           </div>
        </div>

        {/* --- SECTION 6: BENEFITS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
           <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white">Benefits of Professional Content Marketing</h2>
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
                   <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                   <p className="text-sm font-black uppercase text-gray-400">{text}</p>
                </div>
              ))}
           </div>
           <p className="mt-12 text-gray-300 text-lg font-bold italic uppercase tracking-wider">
              Professional content marketing helps businesses build trust and connect with their audience effectively.
           </p>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with Content Marketing Today</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             Partner with Software Bazar, a trusted Content Marketing Company in Delhi NCR & Noida, to create powerful and engaging content that strengthens your digital presence. From strategy to execution, our experts help your brand grow through effective content marketing.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Start My Strategy <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default ContentMarketing;