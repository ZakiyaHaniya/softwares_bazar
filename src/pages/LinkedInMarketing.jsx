import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Comprehensive and verified icon list to prevent ReferenceErrors
import { 
  Linkedin, Target, TrendingUp, Briefcase, CheckCircle2, 
  ArrowRight, Users, FileText, Megaphone, Activity, 
  ShieldCheck, Search, Layers, Code, Building2, 
  HeartPulse, GraduationCap, Rocket, Globe, BarChart3, 
  Landmark, Settings
} from "lucide-react";
import { Link } from "react-router-dom";

const LinkedinMarketing = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="LinkedIn Marketing Services | B2B Lead Generation & Brand Growth – SoftwareBazar" 
        description="SoftwareBazar provides expert LinkedIn Marketing Services in Delhi NCR to help businesses build strong professional brands, generate qualified leads, and connect with decision-makers." 
        url="linkedin-marketing-services" 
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
              LinkedIn <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Marketing Services</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
              {/* Left Column: Content */}
              <div>
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  LinkedIn has become one of the most powerful platforms for professional networking, B2B marketing, and business growth. SoftwareBazar provides expert LinkedIn Marketing Services in Delhi NCR to help businesses build strong professional brands, generate qualified leads, and connect with decision-makers.
                </p>

                <p className="text-gray-500 italic mb-10 text-sm md:text-base border-l-4 border-primary pl-6 py-2">
                  Our team creates customized LinkedIn strategies that combine content marketing, profile optimization, targeted advertising, and lead generation campaigns. Whether you are a startup, corporate company, or service provider, our LinkedIn marketing solutions help you reach the right audience and achieve measurable business results.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Connect with Decision-Makers <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2070&auto=format&fit=crop" 
                      alt="Professional LinkedIn Networking Meeting" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Linkedin size={16} className="text-primary" /> B2B Growth
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
                            <span className="text-[10px] text-blue-400 font-bold uppercase">Networking</span>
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
            Why LinkedIn Marketing Is Important for Your Business
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              LinkedIn is the leading professional platform where businesses can connect with industry professionals, decision-makers, and high-value clients. With the right strategy, LinkedIn can become a powerful source of leads and brand authority.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest">Benefits of LinkedIn marketing include:</h3>
               <div className="grid md:grid-cols-2 gap-6">
                  {[
                     { t: "Reach professionals and business decision-makers", i: Users },
                     { t: "Build strong brand credibility and authority", i: ShieldCheck },
                     { t: "Generate high-quality B2B leads", i: Target },
                     { t: "Increase website traffic and inquiries", i: TrendingUp },
                     { t: "Promote business services effectively", i: Briefcase },
                     { t: "Establish thought leadership in your industry", i: FileText }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm md:text-base font-medium">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl">
              Our LinkedIn Marketing Services in Noida focus on helping businesses grow through professional networking and strategic content.
            </p>
          </div>

          {/* --- SECTION 3: STRATEGY --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our LinkedIn Marketing Strategy
          </h2>
          <p className="text-center text-gray-400 mb-16 max-w-4xl mx-auto text-lg">
             SoftwareBazar follows a structured and data-driven approach to maximize LinkedIn performance.
          </p>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layers size={32} className="text-secondary" /> LinkedIn Profile & Company Page Optimization
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We optimize your business page and personal profiles to make a strong professional impression.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <FileText size={32} className="text-primary" /> Content Strategy & Posting
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our team creates engaging posts, articles, and updates designed to attract and engage your target audience.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Target size={32} className="text-secondary" /> LinkedIn Lead Generation Campaigns
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We implement lead-focused campaigns that connect your business with potential clients and partners.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Megaphone size={32} className="text-primary" /> LinkedIn Advertising & Sponsored Campaigns
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Targeted LinkedIn ads help your brand reach professionals based on industry, job title, location, and interests.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Search size={32} className="text-secondary" /> Audience Targeting & Analytics
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We analyze performance metrics and refine campaigns to improve engagement and conversions.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Activity size={32} className="text-primary" /> Performance Tracking & Reporting
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Detailed analytics reports provide insights into campaign success and growth opportunities.</p>
              </div>
          </div>

          {/* --- SECTION 4: FEATURES --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
             <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white text-center">Features of Our LinkedIn Marketing Services</h2>
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { t: "LinkedIn Company Page Setup & Optimization", i: Layers },
                  { t: "Professional Profile Branding", i: ShieldCheck },
                  { t: "Content Creation & Posting Strategy", i: FileText },
                  { t: "LinkedIn Lead Generation Campaigns", i: Target },
                  { t: "Sponsored Ads & Campaign Management", i: Megaphone },
                  { t: "Audience Research & Targeting", i: Search },
                  { t: "Analytics & Performance Reporting", i: BarChart3 },
                  { t: "Conversion Tracking & Optimization", i: Activity },
                  { t: "B2B Marketing Strategy Development", i: Briefcase },
                  { t: "Brand Awareness Campaigns", i: Globe }
                ].map((item, i) => (
                   <div key={i} className="flex flex-col items-center gap-4 p-6 bg-black/40 border border-white/5 rounded-2xl text-center group hover:border-primary/50 transition-colors">
                      <item.i className="text-primary" size={28} />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300">{item.t}</span>
                   </div>
                ))}
             </div>
             <p className="mt-12 text-center text-gray-400 font-medium italic">Our LinkedIn marketing solutions help businesses across Delhi NCR, Noida, and India establish strong professional connections and generate consistent leads.</p>
          </div>

          {/* --- SECTION 5: WHY CHOOSE US & INDUSTRIES --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Why Choose SoftwareBazar for LinkedIn?</h2>
                <div className="space-y-4">
                   {[
                     "Experienced B2B marketing professionals",
                     "Customized LinkedIn strategies for every industry",
                     "Advanced targeting and campaign management",
                     "Focus on lead generation and brand authority",
                     "Data-driven marketing approach",
                     "Transparent reporting and regular updates",
                     "Proven success in professional networking campaigns"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">We help businesses grow their professional presence and build meaningful industry relationships.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Industries We Serve</h2>
                <p className="text-gray-300 mb-8 text-lg">Our LinkedIn marketing services are ideal for:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {[
                     { t: "IT & Software Companies", i: Code },
                     { t: "Digital Marketing Agencies", i: Megaphone },
                     { t: "Consulting & Financial Firms", i: Landmark }, // Verified
                     { t: "Real Estate Businesses", i: Building2 },
                     { t: "Healthcare & Professional Services", i: HeartPulse },
                     { t: "Educational & Training Institutes", i: GraduationCap },
                     { t: "Startups & Corporate Companies", i: Rocket }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <item.i size={18} className="text-secondary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase">{item.t}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Each industry requires a unique strategy, and we tailor campaigns according to your business goals.</p>
             </div>
          </div>

          {/* --- SECTION 6: BENEFITS --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white text-center">Benefits of Professional LinkedIn Marketing</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
               {[
                  "Connect with high-value professionals",
                  "Generate qualified B2B leads",
                  "Increase brand visibility in your industry",
                  "Strengthen professional credibility",
                  "Improve website traffic and inquiries",
                  "Build long-term business relationships"
               ].map((text, i) => (
                  <div key={i} className="p-6 bg-black/40 rounded-2xl border border-white/5 flex gap-4 items-start">
                     <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                     <p className="text-sm font-bold uppercase text-gray-400">{text}</p>
                  </div>
               ))}
            </div>
            <p className="mt-12 text-center text-gray-300 text-lg font-bold italic">With a strong LinkedIn presence, businesses can expand their network and attract valuable opportunities.</p>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with LinkedIn Marketing Today</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              Grow your professional brand and generate high-quality business leads with SoftwareBazar’s LinkedIn Marketing Services in Delhi NCR. Our experts design result-driven campaigns that help your business reach decision-makers and achieve real growth.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base font-black">
              Start Marketing <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default LinkedinMarketing;