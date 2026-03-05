import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Comprehensive icon list verified to prevent ReferenceErrors
import { 
  Smartphone, Code2, Layers, Cpu, Server, ShieldCheck, 
  Rocket, Search, PenTool, Zap, Globe, CheckCircle2, 
  ArrowRight, Download, Wifi, SmartphoneCharging
} from "lucide-react";
import { Link } from "react-router-dom";

const MobileApplication = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Mobile Application Development Services | SoftwareBazar" 
        description="SoftwareBazar offers native and cross-platform mobile application development services in Delhi NCR and Noida. We build fast, secure, and user-centric apps for iOS and Android." 
        url="mobile-application" 
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Poppins']">
        
        {/* --- MAIN CONTENT START --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-24">
          
          {/* --- SECTION 1: HERO (Centered Heading) --- */}
          <div className="mb-24">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }} 
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight text-center"
            >
              Mobile Application <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Development</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  In a world where mobile devices are the primary interface, your app is your first impression. At SoftwareBazar, we combine innovation, usability, and performance to craft mobile experiences your users will love and trust.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  From native iOS and Android apps to cross-platform solutions, we build scalable mobile applications that drive business growth.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Build My App <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop" 
                      alt="Mobile App Development Interface" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Smartphone size={16} className="text-primary" /> App Active
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-[10px] text-green-500 font-bold uppercase">Online</span>
                          </div>
                       </div>
                       <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "92%" }}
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

          {/* --- SECTION 2: LEADING COMPANY --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Leading Mobile App Development Company
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              SoftwareBazar is a trusted mobile app development company in Noida, serving startups and enterprises with high-performance mobile solutions. We specialize in creating intuitive, secure, and feature-rich applications for both iOS and Android platforms.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-4">Why Mobile Apps Matter?</h3>
               <p className="text-gray-400 mb-6 text-base">
                  Mobile apps offer a direct channel to your customers, providing personalized experiences and higher engagement rates compared to websites.
               </p>
               <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                     "Direct Marketing Channel", "Higher Conversion Rates", 
                     "Personalized User Experience", "Offline Accessibility", 
                     "Brand Recognition"
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-2 text-gray-300 text-sm">
                        <CheckCircle2 size={14} className="text-secondary" /> {item}
                     </div>
                  ))}
               </div>
            </div>
          </div>

          {/* --- SECTION 3: WHY CHOOSE US --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar for Apps?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             We prioritize performance, security, and user experience in every app we build.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              "Native iOS & Android Experts",
              "Cross-Platform Solutions (Flutter/React Native)",
              "User-Centric UI/UX Design",
              "Secure Backend & API Integration",
              " rigorous Testing & QA",
              "Post-Launch Support & Maintenance"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>

          {/* --- SECTION 4: OUR SERVICES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Mobile App Development Services
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Smartphone size={32} className="text-secondary" /> Native App Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Fully native apps using Swift (iOS) and Kotlin (Android) for maximum performance and device capability access.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layers size={32} className="text-primary" /> Cross-Platform App Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Reach both iOS and Android audiences with a single codebase using frameworks like Flutter or React Native.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <PenTool size={32} className="text-secondary" /> Mobile UI/UX Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Beautiful, intuitive interfaces designed specifically for touch screens to ensure navigation feels natural.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Server size={32} className="text-primary" /> Backend & API Development
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Scalable server architectures and secure APIs for real-time data exchange and cloud integration.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Search size={32} className="text-secondary" /> App Store Optimization (ASO)
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Strategies to improve your app's visibility and ranking in the Apple App Store and Google Play Store.</p>
              </div>
          </div>

          {/* --- SECTION 5: PERFORMANCE & SECURITY --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Performance & Security</h2>
                <p className="text-gray-300 mb-8 text-lg">We build apps that are fast, reliable, and secure.</p>
                <div className="space-y-4">
                   {[
                     "Fast loading times & smooth animations", 
                     "Secure data encryption & authentication", 
                     "Offline mode capabilities", 
                     "Battery efficient code", 
                     "GDPR & privacy compliance"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <ShieldCheck size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Advanced Features</h2>
                <p className="text-gray-300 mb-8 text-lg">We integrate cutting-edge features into your mobile apps:</p>
                <div className="grid grid-cols-2 gap-4">
                   {[
                     "Push Notifications", "GPS & Geolocation", 
                     "Camera & AR Integration", "In-App Purchases", 
                     "Social Media Login"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Cpu size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">Custom features tailored to your specific business requirements.</p>
             </div>
          </div>

          {/* --- SECTION 6: IMPORTANCE --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white text-center">Have an App Idea?</h2>
            <p className="text-gray-300 mb-12 text-lg text-center max-w-4xl mx-auto">Let SoftwareBazar turn it into a mobile application that stands out.</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
               {[
                  { t: "Startups", i: Rocket },
                  { t: "E-commerce", i: SmartphoneCharging },
                  { t: "Enterprise", i: Globe },
                  { t: "Healthcare", i: Wifi }
               ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-3 p-6 bg-black/40 rounded-2xl border border-white/5 text-center">
                     <item.i className="text-primary" size={32} />
                     <p className="text-xs font-bold uppercase tracking-widest text-gray-400">For: {item.t}</p>
                  </div>
               ))}
            </div>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Start Your Mobile Project Today</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re looking for a professional mobile app development company in Noida or Delhi NCR, SoftwareBazar is your ideal technology partner.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Free Consultation <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default MobileApplication;