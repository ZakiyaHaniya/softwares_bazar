import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Verified all icons to prevent ReferenceErrors
import { 
  Target, TrendingUp, DollarSign, BarChart3, Search, CheckCircle2, 
  ArrowRight, Layout, Megaphone, FileText, Activity, Layers, 
  Settings, ShieldCheck, Briefcase, Code, Building2, HeartPulse, 
  GraduationCap, ShoppingCart, Coins, MessageSquare, Users, Zap
} from "lucide-react";
import { Link } from "react-router-dom";

const LeadGeneration = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Lead Generation Services in Delhi NCR & Noida | High Quality Business Leads – SoftwareBazar" 
        description="SoftwareBazar provides professional Lead Generation Services in Delhi NCR and Noida designed to help businesses attract the right audience and convert visitors into customers." 
        url="lead-generation-services" 
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Poppins']">
        
        {/* --- SECTION 1: HERO (Centered Heading) --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-24">
          
          <div className="mb-24 text-center">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }} 
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight"
            >
              Lead Generation <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Services in Delhi NCR & Noida</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
              {/* Left Column: Content */}
              <div>
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  In today’s competitive digital world, generating high-quality leads is essential for business growth. SoftwareBazar provides professional Lead Generation Services in Delhi NCR and Noida designed to help businesses attract the right audience, convert visitors into customers, and increase revenue. Our strategic approach combines digital marketing, data analysis, and conversion-focused techniques to deliver measurable results.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  We help startups, small businesses, and enterprises generate targeted leads through optimized websites, landing pages, paid advertising, SEO strategies, and marketing automation. With our data-driven lead generation solutions, your business can build a strong customer pipeline and achieve consistent growth.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Generate Leads Now <ArrowRight size={18} />
                </Link>
              </div>

              {/* Right Column: Image with Overlay */}
              <motion.div 
                 initial={{ opacity: 0, x: 30 }} 
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="relative"
              >
                 <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                    <img 
                      src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" 
                      alt="Strategic Lead Generation Targeting" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Target size={16} className="text-primary" /> Qualified Prospects
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
                            <span className="text-[10px] text-blue-500 font-bold uppercase">Targeting</span>
                          </div>
                       </div>
                       <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "95%" }}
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
            Why Lead Generation Is Important for Your Business
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              Without a proper lead generation strategy, businesses struggle to find potential customers and maintain sales growth. Our Lead Generation Services in Noida and Delhi NCR focus on delivering qualified prospects who are genuinely interested in your products or services.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest">Key benefits include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Attract targeted customers ready to buy", i: Target },
                     { t: "Increase conversion rates and sales", i: TrendingUp },
                     { t: "Reduce marketing costs", i: DollarSign },
                     { t: "Build a consistent sales funnel", i: BarChart3 },
                     { t: "Improve return on investment (ROI)", i: Coins },
                     { t: "Strengthen brand awareness", i: Megaphone }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl">
              By implementing proven lead generation techniques, businesses can achieve long-term growth and higher profitability.
            </p>
          </div>

          {/* --- SECTION 3: STRATEGY --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Lead Generation Strategy
          </h2>
          <p className="text-center text-gray-400 mb-16 max-w-4xl mx-auto text-lg">
             SoftwareBazar follows a structured and result-driven approach to deliver effective lead generation campaigns.
          </p>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Search size={32} className="text-secondary" /> Business & Market Research
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We analyze your industry, competitors, and target audience to develop a customized strategy tailored to your goals.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-primary" /> Landing Page & Website Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our team creates high-converting landing pages and optimized website elements designed to capture user interest and encourage inquiries.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <TrendingUp size={32} className="text-secondary" /> Search Engine Optimization (SEO)
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We optimize your website for relevant keywords to attract organic traffic and generate consistent inbound leads.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Megaphone size={32} className="text-primary" /> Paid Advertising Campaigns
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We run targeted advertising campaigns on Google, social media, and other platforms to reach high-intent audiences.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <FileText size={32} className="text-secondary" /> Content Marketing & Lead Magnets
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Engaging content such as blogs, guides, and downloadable resources helps attract potential customers and capture their contact details.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Activity size={32} className="text-primary" /> Conversion Tracking & Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We monitor performance using analytics tools to refine strategies and improve lead quality continuously.</p>
              </div>
          </div>

          {/* --- SECTION 4: FEATURES --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
             <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white text-center">Features of Our Lead Generation Services</h2>
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { t: "Targeted Audience Research", i: Users },
                  { t: "High-Converting Landing Pages", i: Layout },
                  { t: "Ads & Social Lead Campaigns", i: Megaphone },
                  { t: "Email Marketing Integration", i: FileText },
                  { t: "CRM Integration", i: Settings },
                  { t: "Conversion Rate Optimization", i: Target },
                  { t: "Marketing Automation Setup", i: Activity },
                  { t: "Analytics Tracking & Reporting", i: BarChart3 },
                  { t: "B2B & B2C Lead Solutions", i: Briefcase },
                  { t: "Multi-Channel Strategies", i: Layers }
                ].map((item, i) => (
                   <div key={i} className="flex flex-col items-center gap-4 p-6 bg-black/40 border border-white/5 rounded-2xl text-center group hover:border-primary/50 transition-colors">
                      <item.i className="text-primary" size={28} />
                      <span className="text-xs font-bold uppercase tracking-widest text-gray-300">{item.t}</span>
                   </div>
                ))}
             </div>
             <p className="mt-12 text-center text-gray-400 font-medium italic">Our lead generation services are designed to bring measurable business results for companies across Delhi NCR, Noida, and India.</p>
          </div>

          {/* --- SECTION 5: WHY CHOOSE US & INDUSTRIES --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Why Choose SoftwareBazar for Lead Gen?</h2>
                <div className="space-y-4">
                   {[
                     "Experienced digital marketing professionals",
                     "Customized strategies for every business",
                     "Focus on high-quality and conversion-ready leads",
                     "Data-driven campaign optimization",
                     "Advanced tracking and reporting systems",
                     "Transparent communication and support",
                     "Proven success across multiple industries"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">We believe in delivering results that directly impact your sales and business growth.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Industries We Serve</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {[
                     { t: "IT & Software Companies", i: Code },
                     { t: "Real Estate Businesses", i: Building2 },
                     { t: "Healthcare & Clinics", i: HeartPulse },
                     { t: "Education & Training", i: GraduationCap },
                     { t: "E-commerce & Retail Brands", i: ShoppingCart },
                     { t: "Financial & Consulting Firms", i: Coins },
                     { t: "Service-Based & Startups", i: Briefcase }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <item.i size={18} className="text-secondary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase">{item.t}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Each industry requires a unique strategy, and our team ensures your campaigns are tailored for maximum success.</p>
             </div>
          </div>

          {/* --- SECTION 6: BENEFITS --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white text-center">Benefits of Professional Services</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
               {[
                  "Generate consistent business opportunities",
                  "Improve customer acquisition strategies",
                  "Increase online visibility and credibility",
                  "Build long-term relationships with customers",
                  "Enhance marketing efficiency and performance",
                  "Achieve measurable growth with data insights"
               ].map((text, i) => (
                  <div key={i} className="p-6 bg-black/40 rounded-2xl border border-white/5 flex gap-4 items-start">
                     <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                     <p className="text-sm font-bold uppercase text-gray-400">{text}</p>
                  </div>
               ))}
            </div>
            <p className="mt-12 text-center text-gray-300 text-lg font-bold">By combining technology, creativity, and marketing expertise, we help businesses turn website visitors into valuable customers.</p>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with Lead Generation Today</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you want to increase inquiries, boost sales, and grow your business online, choose SoftwareBazar’s Lead Generation Services in Delhi NCR. Our experts create result-oriented campaigns that help you attract potential customers and achieve real business success.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base font-black">
              Start Project <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default LeadGeneration;