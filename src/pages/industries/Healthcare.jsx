import React, { useEffect } from "react";
// FIXED: Updated import path as requested
import SEO from '../../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
// Added 'Rocket' which was missing in the previous version causing a ReferenceError
import { 
  HeartPulse, Stethoscope, Activity, Calendar, Smartphone, 
  Search, MapPin, Megaphone, FileText, ShieldCheck, BarChart3, 
  CheckCircle2, ArrowRight, UserPlus, Building2, Microscope, 
  Globe, MessageSquare, Share2, Target, PenTool, Star, 
  Layout, Code, TrendingUp, User, Rocket 
} from "lucide-react";
import { Link } from "react-router-dom";

const HealthcareServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Healthcare Website & Digital Marketing Services in Delhi NCR – SoftwareBazar" 
        description="SoftwareBazar provides professional healthcare website development and digital marketing services in Delhi NCR to help medical businesses attract more patients." 
        url="healthcare-website-marketing-services" 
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
            Healthcare <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Website & Marketing</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                In today’s digital era, hospitals, clinics, doctors, and healthcare providers need a strong online presence to connect with patients and build credibility. At SoftwareBazar, we offer professional healthcare website development and digital marketing services in Delhi NCR and Noida designed to help medical businesses attract more patients and improve online engagement.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Our team develops secure, user-friendly healthcare websites and implements strategic digital marketing campaigns tailored specifically for the healthcare industry. Whether you run a hospital, diagnostic center, dental clinic, or wellness center, our solutions help you improve visibility, increase patient inquiries, and build long-term trust.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Book My Consultation <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                    alt="Healthcare Digital Solutions and Patient Engagement" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <HeartPulse size={16} className="text-primary" /> Patient Care
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Online Booking</span>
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
            Why Digital Presence Is Important for Healthcare Businesses
          </h2>
          <div className="space-y-8 text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
            <p>
              Patients often search online before choosing a doctor or clinic. A professional healthcare website and strong online marketing strategy help patients find reliable information and book appointments easily.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Benefits include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Increased patient appointments and inquiries", i: UserPlus },
                     { t: "Improved online visibility on Google", i: Globe },
                     { t: "Stronger trust and professional reputation", i: ShieldCheck },
                     { t: "Easy online appointment booking", i: Calendar },
                     { t: "Better communication with patients", i: MessageSquare },
                     { t: "Mobile-friendly healthcare information access", i: Smartphone }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl text-center">
              A strong digital presence ensures patients can find your services quickly and confidently.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: WEB DEVELOPMENT SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-4xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Healthcare Website Services</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "Clinic & Hospital Design", d: "Modern websites with doctor profiles, services, departments, and booking features.", i: Building2 },
              { t: "Doctor Portfolios", d: "Professional personal websites for doctors to showcase expertise, experience, and services.", i: Stethoscope },
              { t: "Diagnostic Websites", d: "Custom platforms with service listings, test details, and enquiry forms for labs.", i: Microscope },
              { t: "Appointment Systems", d: "User-friendly booking systems that help patients schedule appointments easily.", i: Calendar },
              { t: "Mobile-Responsive", d: "Optimized websites for smartphones and tablets to improve patient experience.", i: Smartphone }
            ].map((step, i) => (
              <div key={i} className="p-8 bg-[#111] border border-white/10 rounded-3xl group hover:border-primary transition-colors">
                <step.i size={32} className="text-secondary mb-6" />
                <h3 className="text-xl font-bold text-white mb-4 uppercase">{step.t}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION 4: DIGITAL MARKETING SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 rounded-[3rem] border border-white/10">
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-center text-white">Digital Marketing for Healthcare</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Search Engine Optimization (SEO)", d: "For healthcare websites.", i: Search },
                { t: "Local SEO", d: "For clinics and hospitals.", i: MapPin },
                { t: "Google Ads", d: "For healthcare lead generation.", i: Target },
                { t: "Social Media Marketing", d: "For healthcare brands.", i: Share2 },
                { t: "Content Marketing", d: "Blog writing for health topics.", i: PenTool },
                { t: "Online Reputation Management", d: "Build credibility.", i: Star }
              ].map((feat, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl text-center group hover:bg-black transition-colors">
                  <feat.i className="text-primary mx-auto mb-4" size={28} />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-300 block mb-2">{feat.t}</span>
                  <span className="text-xs text-gray-500">{feat.d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- SECTION 5: PROCESS & INDUSTRIES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-left">
           <div className="grid lg:grid-cols-2 gap-16">
              <div>
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
                    Our Process & Why Choose Us
                 </h2>
                 <div className="space-y-4">
                    {[
                      "Requirement Analysis – Understand services",
                      "Website Planning – Patient-focused layouts",
                      "Development & Security – HIPAA compliant",
                      "SEO Optimization – Search rankings",
                      "Marketing Execution – Promote services",
                      "Analytics – Monitor patient engagement"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Healthcare Businesses We Serve</h2>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { t: "Hospitals & Clinics", i: Building2 },
                      { t: "Dental & Cosmetic", i: Stethoscope },
                      { t: "Diagnostic Labs", i: Microscope },
                      { t: "Physiotherapy", i: Activity },
                      { t: "Specialists", i: User },
                      { t: "Healthcare Startups", i: Rocket }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-primary/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">Each project is customized based on healthcare industry needs.</p>
              </div>
           </div>
        </div>

        {/* --- SECTION 6: BENEFITS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
           <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white">Benefits of Choosing SoftwareBazar</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {[
                "Healthcare-focused website and marketing solutions",
                "Secure and mobile-friendly design",
                "SEO-optimized healthcare content",
                "Patient-focused digital strategies",
                "Affordable healthcare digital services in India",
                "Transparent reporting and performance tracking"
              ].map((text, i) => (
                <div key={i} className="p-6 bg-black border border-white/5 rounded-2xl flex gap-4 items-center">
                   <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                   <p className="text-sm font-black uppercase text-gray-400">{text}</p>
                </div>
              ))}
           </div>
           <p className="mt-12 text-gray-300 text-lg font-bold italic uppercase tracking-wider">
              Our goal is to help healthcare providers build trust and attract more patients through effective digital solutions.
           </p>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Grow Your Healthcare Practice</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             A professional digital presence is essential for healthcare providers. With SoftwareBazar’s healthcare website and digital marketing services, you can improve patient engagement, increase appointment bookings, and build a strong online reputation.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Start My Digital Transformation <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default HealthcareServices;