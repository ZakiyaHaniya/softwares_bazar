import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  Mail, Users, Target, TrendingUp, BarChart3, Search, 
  CheckCircle2, ArrowRight, Settings, ShieldCheck, 
  Globe, FileText, Smartphone, Activity, Zap, 
  PenTool, Layout, Briefcase, ShoppingCart, GraduationCap, 
  HeartPulse, Building2, Rocket, Share2
} from "lucide-react";
import { Link } from "react-router-dom";

const NewsletterCampaign = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Newsletter Campaign Services | Email Newsletter Marketing Company in Noida – Software Bazar" 
        description="Software Bazar provides result-driven Newsletter Campaign Services in Delhi designed to increase engagement, drive traffic, and improve retention." 
        url="newsletter-campaign-services" 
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
            Newsletter <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Campaign Services</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Newsletter campaigns are one of the most effective ways to stay connected with your audience, build trust, and promote your products or services consistently. At Software Bazar, we provide result-driven Newsletter Campaign Services in Delhi designed to help businesses communicate effectively with customers through engaging and conversion-focused email content.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                As a trusted Email Newsletter Marketing Company in Noida, we help businesses create visually appealing and professionally written newsletters that deliver value to subscribers while strengthening brand identity. Our goal is to help businesses increase engagement, drive traffic, and improve customer retention through strategic email communication.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Whether you are promoting offers, sharing business updates, or educating your audience, our newsletter marketing solutions ensure your messages reach the right people at the right time.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Start My Newsletter <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop" 
                    alt="Newsletter Campaign Marketing Strategy" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <Mail size={16} className="text-primary" /> Active Broadcast
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Delivering Value</span>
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

        {/* --- SECTION 2: IMPORTANCE --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Why Newsletter Campaigns Are Important for Business Growth
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              Email newsletters help businesses maintain direct communication with customers and prospects. A well-planned newsletter campaign keeps your audience informed and encourages repeat engagement.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Key benefits include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Strengthen customer relationships", i: Users },
                     { t: "Increase brand awareness and trust", i: ShieldCheck },
                     { t: "Promote products, offers, and updates", i: Zap },
                     { t: "Drive consistent website traffic", i: TrendingUp },
                     { t: "Improve customer retention", i: Activity },
                     { t: "Boost lead nurturing and conversions", i: Target }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl text-center">
              Our newsletter marketing services in India are designed to provide long-term engagement and business growth.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">Our Newsletter Campaign Services</h2>
          
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6">
            {[
              { t: "Strategy Planning", d: "We develop customized newsletter strategies based on your business goals, audience behavior, and marketing objectives.", i: Target },
              { t: "Design & Content", d: "Our creative team designs visually attractive email templates and engaging content that aligns with your brand identity.", i: PenTool },
              { t: "List Management", d: "We help organize and segment your email database to ensure targeted and personalized communication.", i: Users },
              { t: "Scheduling & Automation", d: "We manage email scheduling, automation workflows, and regular campaign execution for consistent engagement.", i: Settings },
              { t: "Tracking & Optimization", d: "Our team monitors open rates, click-through rates, and user engagement to improve results.", i: BarChart3 }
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
                { t: "Professional Newsletter Design", i: Layout },
                { t: "Responsive Email Templates", i: Smartphone },
                { t: "Audience Segmentation", i: Users },
                { t: "Campaign Automation Setup", i: Zap },
                { t: "A/B Testing & Optimization", i: Activity },
                { t: "Email Deliverability Optimization", i: ShieldCheck },
                { t: "Performance Analytics", i: BarChart3 },
                { t: "Brand-Focused Strategy", i: Target }
              ].map((feat, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl text-center group hover:bg-black transition-colors">
                  <feat.i className="text-primary mx-auto mb-4" size={28} />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">{feat.t}</span>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-gray-500 font-medium italic uppercase tracking-widest text-xs">
              These services help businesses across Delhi NCR, Noida, and India maintain effective communication.
            </p>
          </div>
        </div>

        {/* --- SECTION 5: WHY CHOOSE US --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
            Why Choose Software Bazar for Newsletter Management?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Experienced Digital Marketing Team",
              "Data-Driven Campaign Strategies",
              "Customized Newsletter Designs",
              "Consistent Brand Messaging",
              "Transparent Reporting & Insights",
              "Affordable Newsletter Marketing Solutions",
              "Local Market Expertise in Delhi NCR & Noida"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                 <CheckCircle2 size={20} className="text-primary shrink-0" />
                 <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-12 text-center text-secondary font-black uppercase tracking-widest text-xl">
             We focus on creating newsletters that not only inform but also convert readers into loyal customers.
          </p>
        </div>

        {/* --- SECTION 6: INDUSTRIES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
           <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
              <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Industries We Serve</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                 {[
                   { t: "E-commerce", i: ShoppingCart },
                   { t: "IT & Software", i: Target },
                   { t: "Education", i: GraduationCap },
                   { t: "Healthcare", i: HeartPulse },
                   { t: "Real Estate", i: Building2 },
                   { t: "Startups", i: Rocket },
                   { t: "Service-Based", i: Briefcase }
                 ].map((item, i) => (
                    <div key={i} className="flex flex-col items-center gap-3 text-gray-300 text-[10px] font-black uppercase text-center p-4 bg-white/5 rounded-2xl">
                       <item.i size={20} className="text-secondary" />
                       <span>{item.t}</span>
                    </div>
                 ))}
              </div>
              <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">Each newsletter strategy is customized according to industry-specific requirements.</p>
           </div>
        </div>

        {/* --- SECTION 7: BENEFITS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
           <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white text-center">Benefits of Professional Services</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "Consistent Customer Engagement",
                "Stronger Brand Recognition",
                "Increased Website Traffic",
                "Higher Customer Retention",
                "Better Marketing ROI",
                "Long-Term Audience Relationship Building"
              ].map((text, i) => (
                <div key={i} className="p-6 bg-black border border-white/5 rounded-2xl flex gap-4 items-center">
                   <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                   <p className="text-sm font-black uppercase text-gray-400 leading-tight">{text}</p>
                </div>
              ))}
           </div>
           <p className="mt-12 text-center text-gray-300 text-lg font-bold italic uppercase tracking-wider">
              Our professional newsletter campaigns help businesses create meaningful connections.
           </p>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)]">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with Newsletters Today</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             Partner with Software Bazar, a trusted Email Newsletter Marketing Company in Delhi, to create impactful newsletter campaigns that keep your audience engaged and informed. From design to delivery, we manage every aspect of your email communication strategy.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Launch My Campaign <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default NewsletterCampaign;