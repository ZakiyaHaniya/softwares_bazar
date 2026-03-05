import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Explicitly added 'Target', 'Users', and 'Image as LucideImage' to prevent ReferenceErrors
import { 
  Monitor, Layout, Target, TrendingUp, BarChart3, Search, 
  CheckCircle2, ArrowRight, PenTool, Settings, RefreshCw, 
  FileText, Smartphone, Activity, MousePointer2, Globe, 
  Building2, HeartPulse, GraduationCap, Plane, Rocket, 
  Eye, Megaphone, Zap, ShieldCheck, Briefcase, Users, 
  Image as LucideImage, ShoppingCart, Code
} from "lucide-react";
import { Link } from "react-router-dom";

const DisplayAdvertising = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Display Advertising Services | Banner Ads & Programmatic Display Marketing – SoftwareBazar" 
        description="SoftwareBazar provides professional Display Advertising Services in Delhi designed to promote your business through visually engaging banner ads across websites and apps." 
        url="display-advertising-services" 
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
              Display Advertising <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Services in Delhi</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
              {/* Left Column: Content */}
              <div>
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Display advertising is one of the most effective ways to increase brand awareness, attract potential customers, and reach a large online audience. SoftwareBazar provides professional Display Advertising Services in Delhi designed to promote your business through visually engaging banner ads across websites, apps, and digital platforms.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Our team creates strategic display campaigns that combine compelling visuals, precise targeting, and advanced analytics to ensure your brand reaches the right audience at the right time. Whether your goal is brand awareness, lead generation, or website traffic growth, our display advertising solutions help businesses achieve measurable results.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Start My Ad Campaign <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
                      alt="Digital Display Advertising Performance" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Monitor size={16} className="text-primary" /> Active Banners
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
                            <span className="text-[10px] text-blue-400 font-bold uppercase">Impressions High</span>
                          </div>
                       </div>
                       <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "96%" }}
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
            Why Display Advertising Is Important for Business Growth
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              Display advertising allows businesses to showcase their products and services through visually attractive ads that capture attention instantly. Unlike traditional marketing methods, display campaigns provide measurable performance data and advanced targeting options.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest">Key benefits include:</h3>
               <div className="grid md:grid-cols-2 gap-6">
                  {[
                     { t: "Increase brand awareness and online visibility", i: Eye },
                     { t: "Reach targeted audiences across websites and apps", i: Target },
                     { t: "Drive website traffic and customer engagement", i: TrendingUp },
                     { t: "Support remarketing and retargeting strategies", i: RefreshCw },
                     { t: "Improve overall digital marketing performance", i: Activity },
                     { t: "Strengthen brand recall through visual marketing", i: LucideImage } 
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm md:text-base font-medium">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl">
              Our Display Advertising Services in Noida help businesses create impactful advertising campaigns that deliver consistent results.
            </p>
          </div>

          {/* --- SECTION 3: STRATEGY --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Display Advertising Strategy
          </h2>
          <p className="text-center text-gray-400 mb-16 max-w-4xl mx-auto text-lg">
             SoftwareBazar follows a structured and data-driven approach to maximize display advertising performance.
          </p>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Search size={32} className="text-secondary" /> Audience Research & Targeting
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We identify your ideal customers based on demographics, interests, behavior, and location to ensure precise ad targeting.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <PenTool size={32} className="text-primary" /> Creative Banner Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our designers create visually engaging banners and graphics that attract attention and encourage clicks.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Settings size={32} className="text-secondary" /> Campaign Setup & Management
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We set up campaigns on platforms such as Google Display Network and other advertising networks to reach relevant audiences.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <RefreshCw size={32} className="text-primary" /> Remarketing & Retargeting Campaigns
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We target users who have previously visited your website to increase conversions and improve ROI.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Activity size={32} className="text-secondary" /> Performance Tracking & Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Using advanced analytics tools, we monitor campaign performance and continuously optimize ads for better results.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <FileText size={32} className="text-primary" /> Reporting & Insights
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Detailed performance reports help you understand impressions, clicks, conversions, and campaign effectiveness.</p>
              </div>
          </div>

          {/* --- SECTION 4: FEATURES --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
             <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white text-center">Features of Our Display Advertising Services</h2>
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { t: "Google Display Network Campaigns", i: Globe },
                  { t: "Banner & Creative Ad Design", i: Layout },
                  { t: "Programmatic Advertising Setup", i: Zap },
                  { t: "Audience Targeting & Segmentation", i: Users },
                  { t: "Remarketing & Retargeting Ads", i: RefreshCw },
                  { t: "Mobile & App Display Advertising", i: Smartphone },
                  { t: "Conversion Tracking Integration", i: ShieldCheck },
                  { t: "Campaign Performance Reports", i: BarChart3 },
                  { t: "A/B Testing & Optimization", i: Activity },
                  { t: "Multi-Channel Display Campaigns", i: Megaphone }
                ].map((item, i) => (
                   <div key={i} className="flex flex-col items-center gap-4 p-6 bg-black/40 border border-white/5 rounded-2xl text-center group hover:border-primary/50 transition-colors">
                      <item.i className="text-primary" size={28} />
                      <span className="text-xs font-bold uppercase tracking-widest text-gray-300">{item.t}</span>
                   </div>
                ))}
             </div>
             <p className="mt-12 text-center text-gray-400 font-medium italic">Our display advertising solutions are designed to deliver measurable business growth for companies across Delhi NCR, Noida, and India.</p>
          </div>

          {/* --- SECTION 5: WHY CHOOSE US & INDUSTRIES --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Why Choose SoftwareBazar for Display Advertising?</h2>
                <div className="space-y-4">
                   {[
                     "Experienced digital advertising professionals",
                     "Creative and engaging banner designs",
                     "Advanced audience targeting strategies",
                     "Data-driven campaign management",
                     "Continuous monitoring and optimization",
                     "Transparent reporting and communication",
                     "Focus on brand awareness and lead generation"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">We help businesses increase visibility and reach new customers through impactful visual advertising campaigns.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Industries We Serve</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {[
                     { t: "E-commerce & Retail Businesses", i: ShoppingCart }, 
                     { t: "IT & Software Companies", i: Code }, 
                     { t: "Real Estate Firms", i: Building2 },
                     { t: "Healthcare & Medical Services", i: HeartPulse },
                     { t: "Educational & Training Institutes", i: GraduationCap },
                     { t: "Travel & Hospitality Businesses", i: Plane },
                     { t: "Service-Based Companies & Startups", i: Briefcase }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-gray-300 text-sm font-bold uppercase">
                         {item.i && React.createElement(item.i, { size: 18, className: "text-secondary shrink-0" })}
                         <span>{item.t}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Each campaign is customized according to your business goals and industry requirements.</p>
             </div>
          </div>

          {/* --- SECTION 6: BENEFITS --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white text-center">Benefits of Professional Display Advertising</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
               {[
                  "Expand brand reach across multiple digital platforms",
                  "Increase website traffic and customer engagement",
                  "Support overall digital marketing strategies",
                  "Improve conversions with remarketing campaigns",
                  "Strengthen brand recognition through visual storytelling",
                  "Achieve measurable growth with performance analytics"
               ].map((text, i) => (
                  <div key={i} className="p-6 bg-black/40 rounded-2xl border border-white/5 flex gap-4 items-start">
                     <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                     <p className="text-sm font-bold uppercase text-gray-400">{text}</p>
                  </div>
               ))}
            </div>
            <p className="mt-12 text-center text-gray-300 text-lg font-bold italic">Display advertising helps businesses stay visible and competitive in a fast-moving digital environment.</p>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with Display Advertising Today</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              Promote your brand effectively and reach your target audience with SoftwareBazar’s Display Advertising Services in Delhi. Our experts create high-performing visual campaigns that help your business grow and achieve measurable marketing success.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base font-black">
              Start Campaign <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default DisplayAdvertising;