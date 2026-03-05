import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Comprehensive icon list verified to prevent ReferenceErrors (Target, Users, Megaphone included)
import { 
  Mail, Users, Target, PenTool, Zap, Send, BarChart3, CheckCircle2, 
  ArrowRight, Layout, Database, RefreshCw, FileText, Smartphone, 
  Settings, ShieldCheck, ShoppingCart, Code, HeartPulse, GraduationCap, 
  Building2, Coins, Briefcase, Rocket, Globe, Megaphone
} from "lucide-react";
import { Link } from "react-router-dom";

const EmailMarketing = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Email Marketing Company in Delhi NCR | Professional Email Marketing Services – SoftwareBazar" 
        description="SoftwareBazar is a trusted Email Marketing Company in Delhi NCR, offering result-driven email marketing services designed to connect your brand with the right audience." 
        url="email-marketing-services" 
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
              Email Marketing <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Company in Delhi NCR</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
              {/* Left Column: Content */}
              <div>
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Marketing remains one of the most powerful digital marketing strategies for building customer relationships, increasing engagement, and driving consistent business growth. SoftwareBazar is a trusted Email Marketing Company in Delhi NCR, offering result-driven email marketing services designed to connect your brand with the right audience.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Our email marketing strategies focus on creating personalized campaigns, engaging newsletters, promotional emails, and automated workflows that convert subscribers into loyal customers. Whether you want to promote products, generate leads, or maintain customer relationships, our professional email marketing solutions help you achieve measurable results.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Connect with Customers <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1557200134-90327ee9fafa?q=80&w=2070&auto=format&fit=crop" 
                      alt="Professional Email Marketing Strategy" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Mail size={16} className="text-primary" /> Active Campaigns
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-[10px] text-green-400 font-bold uppercase">Delivered</span>
                          </div>
                       </div>
                       <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "98%" }}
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
            Why Email Marketing Is Important for Your Business
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              Email marketing is a direct and cost-effective way to communicate with your audience and keep them engaged with your brand. With the right strategy, businesses can build long-term relationships and increase conversions.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest">Key benefits include:</h3>
               <div className="grid md:grid-cols-2 gap-6">
                  {[
                     "Direct communication with potential customers",
                     "High return on investment (ROI)",
                     "Personalized marketing campaigns",
                     "Increased customer engagement and loyalty",
                     "Improved brand awareness and retention",
                     "Consistent website traffic and lead generation"
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm md:text-base font-medium">
                        <CheckCircle2 size={18} className="text-secondary shrink-0" /> {item}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl">
              Our Email Marketing Services in Noida help businesses stay connected with customers while improving marketing performance.
            </p>
          </div>

          {/* --- SECTION 3: STRATEGY --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Email Marketing Strategy
          </h2>
          <p className="text-center text-gray-400 mb-16 max-w-4xl mx-auto text-lg">
             SoftwareBazar follows a structured and professional approach to deliver effective email marketing campaigns.
          </p>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Users size={32} className="text-secondary" /> Audience Research & Segmentation
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We analyze your customer data and segment your audience to deliver targeted and personalized emails.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Target size={32} className="text-primary" /> Email Campaign Planning
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our team develops strategic email marketing plans based on your business goals, industry trends, and customer behavior.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <PenTool size={32} className="text-secondary" /> Creative Email Design & Content
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We create visually attractive and mobile-friendly email templates that capture attention and encourage action.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Zap size={32} className="text-primary" /> Automation & Workflow Setup
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Automated email sequences help nurture leads, onboard customers, and maintain ongoing engagement.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Send size={32} className="text-secondary" /> Campaign Execution & Delivery
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We ensure emails are properly scheduled, optimized for deliverability, and sent at the right time.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <BarChart3 size={32} className="text-primary" /> Analytics & Performance Tracking
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We monitor open rates, click-through rates, conversions, and user engagement to continuously improve campaign performance.</p>
              </div>
          </div>

          {/* --- SECTION 4: FEATURES --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
             <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white text-center">Features of Our Email Marketing Services</h2>
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { t: "Promotional Email Campaigns", i: Megaphone },
                  { t: "Newsletter Design & Management", i: FileText },
                  { t: "Bulk Email Marketing Solutions", i: Database },
                  { t: "Email Automation Setup", i: Zap },
                  { t: "Drip Campaigns & Lead Nurturing", i: RefreshCw },
                  { t: "Custom Email Template Design", i: Layout },
                  { t: "Customer Segmentation & Targeting", i: Users },
                  { t: "A/B Testing for Email Campaigns", i: Target },
                  { t: "Email Deliverability Optimization", i: ShieldCheck },
                  { t: "Detailed Performance Reports", i: BarChart3 }
                ].map((item, i) => (
                   <div key={i} className="flex flex-col items-center gap-4 p-6 bg-black/40 border border-white/5 rounded-2xl text-center group hover:border-primary/50 transition-colors">
                      <item.i className="text-primary" size={28} />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300">{item.t}</span>
                   </div>
                ))}
             </div>
             <p className="mt-12 text-center text-gray-400 font-medium italic">Our services help businesses across Delhi NCR, Noida, and India build effective communication channels and improve customer engagement.</p>
          </div>

          {/* --- SECTION 5: WHY CHOOSE US & INDUSTRIES --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Why Choose SoftwareBazar for Email Marketing?</h2>
                <div className="space-y-4">
                   {[
                     "Experienced email marketing professionals",
                     "Customized strategies for each business",
                     "Mobile-responsive and engaging email designs",
                     "Data-driven campaign optimization",
                     "Advanced automation and segmentation techniques",
                     "Transparent reporting and performance insights",
                     "Focus on conversions and customer retention"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">We help businesses create meaningful email campaigns that generate leads, increase sales, and build lasting relationships.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Industries We Serve</h2>
                <p className="text-gray-300 mb-8 text-lg">Our email marketing services are suitable for a wide range of industries:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {[
                     { t: "E-commerce & Online Stores", i: ShoppingCart },
                     { t: "IT & Software Companies", i: Code },
                     { t: "Healthcare & Clinics", i: HeartPulse },
                     { t: "Educational Institutes", i: GraduationCap },
                     { t: "Real Estate Businesses", i: Building2 },
                     { t: "Financial & Consulting Firms", i: Coins },
                     { t: "Service-Based & Startups", i: Briefcase }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <item.i size={18} className="text-secondary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase">{item.t}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Every business has unique communication needs, and our strategies are customized to deliver the best results.</p>
             </div>
          </div>

          {/* --- SECTION 6: BENEFITS --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white text-center">Benefits of Professional Services</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
               {[
                  "Build strong relationships with customers",
                  "Increase repeat business and customer loyalty",
                  "Promote products and services effectively",
                  "Improve conversion rates through targeted campaigns",
                  "Strengthen brand awareness",
                  "Gain valuable insights through analytics"
               ].map((text, i) => (
                  <div key={i} className="p-6 bg-black/40 rounded-2xl border border-white/5 flex gap-4 items-start">
                     <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                     <p className="text-sm font-bold uppercase text-gray-400">{text}</p>
                  </div>
               ))}
            </div>
            <p className="mt-12 text-center text-gray-300 text-lg font-bold italic">Email marketing is one of the most reliable ways to maintain long-term engagement and drive consistent business growth.</p>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with Email Marketing Today</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you want to connect with customers, promote your services effectively, and increase conversions, choose SoftwareBazar’s Email Marketing Services in Delhi. Our experts create professional and result-oriented email campaigns that help your business grow.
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

export default EmailMarketing;