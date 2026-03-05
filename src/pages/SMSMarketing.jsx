import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component is imported here to prevent ReferenceErrors
import { 
  MessageSquare, Smartphone, Zap, Users, Target, PenTool, Send, 
  Bell, Activity, CheckCircle2, ArrowRight, Rocket, BarChart3, 
  ShoppingCart, GraduationCap, HeartPulse, Building2, Coins, 
  Plane, Utensils, RefreshCw, Layout, FileText, Settings, ShieldCheck, 
  Globe, Megaphone, Store
} from "lucide-react";
import { Link } from "react-router-dom";

const SmsMarketing = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="SMS Marketing Services | Bulk SMS & Promotional SMS Solutions – SoftwareBazar" 
        description="SoftwareBazar provides professional SMS Marketing Services in Noida to help businesses deliver promotional messages, alerts, and updates instantly." 
        url="sms-marketing-services" 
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
              SMS Marketing <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Services</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
              {/* Left Column: Content */}
              <div>
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  SMS marketing is one of the fastest and most effective ways to communicate directly with customers and promote business offers. SoftwareBazar provides professional SMS Marketing Services in Noida to help businesses deliver promotional messages, alerts, and updates instantly to their target audience.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  With high open rates and immediate delivery, SMS marketing helps businesses reach customers quickly and effectively. Our team creates targeted SMS campaigns designed to increase customer engagement, drive sales, and strengthen brand communication.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Connect Instantly <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop" 
                      alt="SMS Marketing Communication" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <MessageSquare size={16} className="text-primary" /> Campaign Sent
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-[10px] text-green-500 font-bold uppercase">100% Delivered</span>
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
            Why SMS Marketing Is Important for Your Business
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              SMS marketing allows businesses to connect with customers in real-time and deliver important updates or promotional offers directly to their mobile devices.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest">Key benefits include:</h3>
               <div className="grid md:grid-cols-2 gap-6">
                  {[
                     { t: "Instant communication with customers", i: Zap },
                     { t: "High message open and response rates", i: Activity },
                     { t: "Effective promotion of offers and discounts", i: ShoppingCart },
                     { t: "Increased customer engagement and retention", i: Users },
                     { t: "Direct and personalized marketing communication", i: Smartphone },
                     { t: "Improved lead generation and sales conversions", i: Target }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm md:text-base font-medium">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl">
              Our SMS Marketing Services in Noida and Delhi NCR help businesses maintain strong customer relationships through fast and reliable messaging.
            </p>
          </div>

          {/* --- SECTION 3: STRATEGY --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our SMS Marketing Strategy
          </h2>
          <p className="text-center text-gray-400 mb-16 max-w-4xl mx-auto text-lg">
             SoftwareBazar follows a structured approach to create high-performing SMS campaigns.
          </p>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Users size={32} className="text-secondary" /> Audience Segmentation & Targeting
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We identify and segment your audience based on demographics, location, and behavior to deliver relevant messages.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <PenTool size={32} className="text-primary" /> Campaign Planning & Content Creation
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our team crafts short, engaging, and action-oriented SMS content to encourage customer responses.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Send size={32} className="text-secondary" /> Bulk SMS Campaign Execution
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We schedule and send messages at the right time to maximize engagement and conversion rates.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Bell size={32} className="text-primary" /> Promotional & Transactional SMS Setup
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We manage both promotional campaigns and important business notifications such as order confirmations and appointment reminders.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <BarChart3 size={32} className="text-secondary" /> Performance Tracking & Reporting
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We monitor delivery reports, response rates, and campaign performance to improve future campaigns.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <RefreshCw size={32} className="text-primary" /> Optimization & Strategy Improvement
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Continuous monitoring ensures better targeting and improved marketing performance over time.</p>
              </div>
          </div>

          {/* --- SECTION 4: FEATURES --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
             <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white text-center">Features of Our SMS Marketing Services</h2>
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { t: "Bulk Promotional SMS Campaigns", i: Megaphone },
                  { t: "Transactional SMS Notifications", i: Bell },
                  { t: "OTP & Verification Message Setup", i: ShieldCheck },
                  { t: "Event & Offer Promotions", i: Zap },
                  { t: "Customer Reminder & Alert Messages", i: Smartphone },
                  { t: "Marketing Automation Integration", i: RefreshCw },
                  { t: "SMS Campaign Scheduling", i: Layout },
                  { t: "Targeted Audience Segmentation", i: Users },
                  { t: "Real-Time Delivery Reports", i: FileText },
                  { t: "Campaign Analytics & Optimization", i: Activity }
                ].map((item, i) => (
                   <div key={i} className="flex flex-col items-center gap-4 p-6 bg-black/40 border border-white/5 rounded-2xl text-center group hover:border-primary/50 transition-colors">
                      {item.i && React.createElement(item.i, { size: 28, className: "text-primary" })}
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300">{item.t}</span>
                   </div>
                ))}
             </div>
             <p className="mt-12 text-center text-gray-400 font-medium italic">Our SMS marketing solutions help businesses across Delhi NCR, Noida, and India improve customer communication and increase marketing effectiveness.</p>
          </div>

          {/* --- SECTION 5: WHY CHOOSE US & INDUSTRIES --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Why Choose SoftwareBazar for SMS Marketing?</h2>
                <div className="space-y-4">
                   {[
                     "Experienced mobile marketing professionals",
                     "Customized SMS campaigns based on business goals",
                     "Fast and reliable bulk messaging solutions",
                     "High delivery and engagement rates",
                     "Data-driven campaign optimization",
                     "Transparent reporting and performance insights",
                     "Focus on business growth and customer engagement"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-primary font-bold italic">We help businesses communicate effectively with customers through simple yet powerful SMS marketing strategies.</p>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Industries We Serve</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {[
                     { t: "E-commerce & Retail Businesses", i: ShoppingCart },
                     { t: "Education & Coaching Centers", i: GraduationCap },
                     { t: "Healthcare & Clinics", i: HeartPulse },
                     { t: "Real Estate Companies", i: Building2 },
                     { t: "Financial & Service-Based", i: Coins },
                     { t: "Travel & Event Management", i: Plane },
                     { t: "Restaurants & Hospitality", i: Utensils }
                   ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                         {item.i && React.createElement(item.i, { size: 18, className: "text-secondary shrink-0" })}
                         <span>{item.t}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Each campaign is customized to match industry requirements and customer behavior.</p>
             </div>
          </div>

          {/* --- SECTION 6: BENEFITS --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white text-center">Benefits of Professional Services</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
               {[
                  "Reach customers instantly through mobile devices",
                  "Promote offers and announcements quickly",
                  "Increase event participation and bookings",
                  "Improve customer communication and retention",
                  "Boost sales through timely promotional messages",
                  "Strengthen overall digital marketing strategy"
               ].map((text, i) => (
                  <div key={i} className="p-6 bg-black/40 rounded-2xl border border-white/5 flex gap-4 items-start">
                     <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                     <p className="text-sm font-bold uppercase text-gray-400">{text}</p>
                  </div>
               ))}
            </div>
            <p className="mt-12 text-center text-gray-300 text-lg font-bold italic">SMS marketing helps businesses maintain consistent engagement and achieve faster marketing results.</p>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with SMS Marketing Today</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              Connect with your audience instantly using SoftwareBazar’s SMS Marketing Services in Delhi. Our experts create targeted SMS campaigns that help your business increase engagement, drive sales, and improve customer relationships.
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

export default SmsMarketing;