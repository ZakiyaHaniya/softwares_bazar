import React, { useEffect } from "react";
// FIXED: Updated import path as requested
import SEO from '../../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  Plane, MapPin, Globe, Search, Instagram, Facebook, Youtube, 
  Mail, MessageSquare, TrendingUp, BarChart3, Users, Target, 
  ShieldCheck, CheckCircle2, ArrowRight, Smartphone, Compass, 
  Megaphone, FileText, Rocket, Zap, Layout, Building2, 
  Briefcase, Car, Camera
} from "lucide-react";
import { Link } from "react-router-dom";

const TravelTourismServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Grow Your Travel Business with Powerful Digital Marketing | SoftwareBazar" 
        description="SoftwareBazar provides travel and tourism digital marketing services designed to increase online visibility, generate quality leads, and convert visitors into loyal customers." 
        url="travel-tourism-digital-marketing" 
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Poppins']">
        
        {/* --- SECTION 1: HERO --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-24 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }} 
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight"
          >
            Travel & Tourism <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Digital Marketing</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                The travel and tourism industry has become highly digital. Today’s travelers search online for destinations, compare travel packages, read reviews, and book their trips through websites and mobile platforms. Whether you run a travel agency, tour operator, hotel, resort, or travel startup, a strong online presence is essential to attract customers and increase bookings.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Travel & tourism digital marketing helps businesses reach potential travelers at the right time with the right message. Through SEO, social media marketing, content creation, and targeted advertising campaigns, travel brands can connect with global audiences and drive consistent growth.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Start My Journey <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                    alt="Travel Digital Marketing and Booking Strategies" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <Plane size={16} className="text-primary" /> Destination Reached
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Bookings Up</span>
                     </div>
                     <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: "96%" }} transition={{ duration: 1.5 }} className="h-full bg-secondary rounded-full" />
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
            Why Digital Marketing is Important for Travel & Tourism
          </h2>
          <div className="space-y-8 text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
            <p>
              Travel decisions are highly influenced by online research. Customers explore destinations, check ratings, and compare prices before booking. If your travel business does not appear in search results or social media platforms, you may lose valuable opportunities.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Benefits include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Increased online bookings and inquiries", i: TrendingUp },
                     { t: "Higher brand visibility across search engines", i: Globe },
                     { t: "Better engagement through travel visuals", i: Camera },
                     { t: "Improved customer trust through reviews", i: ShieldCheck },
                     { t: "Measurable results and ROI", i: BarChart3 },
                     { t: "Showcase services effectively", i: Layout }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl text-center">
              Digital marketing allows travel brands to showcase their services, promote attractive travel packages, and engage with customers through creative content.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Travel Digital Marketing Services</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "Travel SEO", d: "We optimize your website using keywords such as travel agency services, holiday packages, and tour operators.", i: Search },
              { t: "Social Media", d: "Showcase stunning destinations on Instagram, Facebook, and YouTube with reels and influencer campaigns.", i: Instagram },
              { t: "Paid Advertising", d: "Google Ads and social media ads to reach people actively searching for trips and holiday packages.", i: Megaphone },
              { t: "Content Marketing", d: "High-quality blogs, destination guides, and travel tips to improve rankings and help travelers plan.", i: Compass },
              { t: "Email & WhatsApp", d: "Promote special offers, seasonal packages, and last-minute deals directly to customers.", i: Mail }
            ].map((step, i) => (
              <div key={i} className="p-8 bg-[#111] border border-white/10 rounded-3xl group hover:border-primary transition-colors">
                <step.i size={32} className="text-secondary mb-6" />
                <h3 className="text-xl font-bold text-white mb-4 uppercase">{step.t}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION 4: BENEFITS & AUDIENCE --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 rounded-[3rem] border border-white/10">
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-center text-white">Who Can Benefit?</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Travel Agencies", i: Briefcase },
                { t: "Hotels & Resorts", i: Building2 },
                { t: "Adventure Travel", i: Compass },
                { t: "Tourism Boards", i: Globe },
                { t: "Cruise & Startups", i: Rocket },
                { t: "Car Rental Services", i: Car }
              ].map((feat, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl flex gap-4 items-center group hover:bg-black transition-colors">
                  <feat.i className="text-primary shrink-0" size={28} />
                  <span className="text-[12px] font-black uppercase tracking-widest text-gray-300">{feat.t}</span>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-gray-500 font-medium italic uppercase tracking-widest text-xs">
              We create customized marketing strategies based on your business type and target audience.
            </p>
          </div>
        </div>

        {/* --- SECTION 5: WHY CHOOSE US --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-left">
           <div className="grid lg:grid-cols-2 gap-16">
              <div>
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
                    Why Choose Professional Services?
                 </h2>
                 <div className="space-y-4">
                    {[
                      "The travel industry is highly competitive and constantly evolving",
                      "Ensure your business reaches the right audience with compelling campaigns",
                      "Combination of SEO, paid advertising, and social media marketing",
                      "Increase visibility and attract new customers",
                      "Build a strong digital presence for long-term success"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Key Benefits</h2>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { t: "Global Audience", i: Globe },
                      { t: "Promote Packages", i: Megaphone },
                      { t: "Build Brand Trust", i: ShieldCheck },
                      { t: "Generate Leads", i: Target },
                      { t: "Improve Rankings", i: TrendingUp },
                      { t: "Visual Engagement", i: Camera }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-primary/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">Digital marketing helps travel businesses remain competitive and adapt to changing customer behavior.</p>
              </div>
           </div>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white leading-tight">Grow Your Travel Business</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             Our travel and tourism digital marketing services are designed to increase your online visibility, generate quality leads, and convert website visitors into loyal customers. Our goal is to help you build a strong digital presence and achieve long-term success.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Book My Consultation <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default TravelTourismServices;