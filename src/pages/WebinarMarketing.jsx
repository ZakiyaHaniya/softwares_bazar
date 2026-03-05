import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  Video, Users, MousePointer2, PieChart, Target, Megaphone, 
  Layers, BarChart3, Globe, ShieldCheck, TrendingUp, 
  MessageSquare, CheckCircle2, ArrowRight, Zap, PenTool, 
  Layout, FileText, Share2, Rocket, Briefcase, Building2, 
  GraduationCap, HeartPulse, Code, Search, Map, Link as LinkIcon, 
  RefreshCw, Smartphone, Headphones
} from "lucide-react";
import { Link } from "react-router-dom";

const WebinarMarketing = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Professional Webinar Marketing Services | Webinar Promotion Company in Noida – SoftwareBazar" 
        description="SoftwareBazar offers result-driven webinar marketing services in Delhi NCR designed to help businesses connect directly with their target audience through interactive online events." 
        url="webinar-marketing-services" 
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
            Webinar <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Marketing Services</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Webinar marketing is one of the most effective digital strategies for educating audiences, generating qualified leads, and building brand authority. At SoftwareBazar, we offer result-driven webinar marketing services in Delhi NCR designed to help businesses connect directly with their target audience through interactive online events.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                From webinar planning and promotion to lead nurturing and performance tracking, our expert team manages the complete webinar marketing process. Whether you are launching a product, sharing industry insights, or building customer trust, our webinar marketing strategies help you attract engaged audiences and increase conversions.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Launch My Webinar <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.pexels.com/photos/6321245/pexels-photo-6321245.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                    alt="Professional Webinar Presentation and Marketing" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <Video size={16} className="text-primary" /> Live Stream
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Engaged Audience</span>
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
            Why Webinar Marketing Is Important for Business Growth
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed text-left">
            <p>
              Webinars provide a direct platform to communicate with potential customers, demonstrate expertise, and build long-term relationships. Compared to traditional marketing methods, webinars offer higher engagement and better lead quality.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Benefits include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "High-quality lead generation", i: Target },
                     { t: "Direct interaction with target audiences", i: Users },
                     { t: "Increased brand credibility and authority", i: ShieldCheck },
                     { t: "Higher conversion rates", i: TrendingUp },
                     { t: "Valuable audience insights and feedback", i: MessageSquare },
                     { t: "Long-term content assets for campaigns", i: FileText }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl text-center">
              Businesses using webinar marketing can educate customers while promoting their services in a professional and engaging way.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Webinar Marketing Services</h2>
          
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "Strategy & Planning", d: "We help you choose the right topics, audience segments, and promotional strategies to maximize success.", i: Target },
              { t: "Promotion & Advertising", d: "Our team promotes webinars through email, social ads, Google Ads, and landing pages.", i: Megaphone },
              { t: "Lead Generation", d: "We design conversion-focused webinars that help businesses generate qualified leads and build relationships.", i: Users },
              { t: "Funnel Creation", d: "We create optimized registration pages, follow-up email sequences, and remarketing campaigns.", i: Layers },
              { t: "Analytics & Optimization", d: "Our team tracks attendee behavior, engagement rates, and conversions to improve performance.", i: BarChart3 }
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
           <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white text-center tracking-tighter">Our Marketing Process</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { t: "Goal Setting & Research", d: "Understand business objectives and target users.", i: Search },
                { t: "Topic & Content Planning", d: "Create engaging webinar themes.", i: Zap },
                { t: "Landing Page Setup", d: "Build optimized webinar registration pages.", i: Layout },
                { t: "Promotion Management", d: "Drive registrations through targeted marketing.", i: Megaphone },
                { t: "Execution Support", d: "Technical and promotional support during live sessions.", i: Headphones },
                { t: "Post-Webinar Follow-Up", d: "Lead nurturing through email and remarketing.", i: RefreshCw },
                { t: "Performance Reporting", d: "Analyze results and optimize strategies.", i: BarChart3 }
              ].map((step, i) => (
                <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-2xl flex flex-col gap-3 group hover:bg-white/10 transition-colors">
                   <step.i size={24} className="text-primary" />
                   <h4 className="text-sm font-black uppercase text-white tracking-widest">{step.t}</h4>
                   <p className="text-xs text-gray-400 leading-relaxed">{step.d}</p>
                </div>
              ))}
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
                      "Experienced digital marketing professionals",
                      "End-to-end webinar marketing solutions",
                      "Conversion-focused promotion strategies",
                      "Audience targeting and segmentation",
                      "Affordable webinar marketing services in India",
                      "Transparent performance analytics"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                 </div>
                 <p className="mt-8 text-primary font-black uppercase tracking-widest text-lg italic">
                    Our focus is on helping businesses create impactful webinars that generate real results.
                 </p>
              </div>
              <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Industries We Serve</h2>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { t: "IT & Software Companies", i: Briefcase },
                      { t: "Digital Marketing Agencies", i: BarChart3 },
                      { t: "Education & Training", i: GraduationCap },
                      { t: "Healthcare & Wellness", i: HeartPulse },
                      { t: "Real Estate Businesses", i: Building2 },
                      { t: "Startups & Local Businesses", i: Rocket }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-primary/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase tracking-wider">
                    Each webinar campaign is customized based on industry needs and audience behavior.
                 </p>
              </div>
           </div>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white leading-tight">Grow Your Brand with Strategic Webinar Marketing</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             Webinars are a powerful marketing tool for building trust, generating leads, and educating customers. With SoftwareBazar’s professional webinar marketing services, your business can create engaging online events that strengthen brand authority.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Start My Webinar Strategy <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default WebinarMarketing;