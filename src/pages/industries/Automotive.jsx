import React, { useEffect } from "react";
// FIXED: Path adjusted for consistency
import SEO from '../../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  Car, Wrench, Settings, Search, Instagram, Facebook, Youtube, 
  Zap, FileText, Mail, MessageSquare, TrendingUp, Users, Target, 
  BarChart3, Globe, ShieldCheck, CheckCircle2, ArrowRight, MapPin, 
  Video, Smartphone, Layout, ShoppingBag, Truck
} from "lucide-react";
import { Link } from "react-router-dom";

const AutomotiveServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Drive More Customers & Sales with Automotive Digital Marketing | SoftwareBazar" 
        description="SoftwareBazar provides automotive digital marketing services to help dealerships, manufacturers, and service providers grow brand visibility and generate leads." 
        url="automotive-digital-marketing-services" 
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
            Automotive <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Digital Marketing</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                The automotive industry has transformed with digital technology. Today, customers research vehicles, compare prices, read reviews, and explore dealerships online before making a purchase decision. Whether you run a car dealership, auto repair service, spare parts business, or automotive brand, a strong online presence is essential for attracting potential customers and increasing sales.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Automotive digital marketing helps businesses connect with buyers at every stage of their journey — from awareness to purchase. With strategic SEO, social media marketing, paid advertising, and lead generation campaigns, your automotive business can reach the right audience and stand out in a competitive market.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Our automotive digital marketing services are designed to help dealerships, manufacturers, and service providers grow their brand visibility, generate high-quality leads, and drive long-term customer relationships.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Drive More Sales <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                    alt="Automotive Digital Marketing and Car Dealership" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <Car size={16} className="text-primary" /> Showroom Live
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Test Drives Booked</span>
                     </div>
                     <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: "97%" }} transition={{ duration: 1.5 }} className="h-full bg-secondary rounded-full" />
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
            Why Digital Marketing is Important for Automotive Businesses
          </h2>
          <div className="space-y-8 text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
            <p>
              Modern car buyers rely heavily on online research before visiting a showroom. They compare features, read customer reviews, and search for nearby dealerships. If your business is not visible online, you risk losing valuable customers to competitors.
            </p>
            <p>
              Digital marketing helps automotive brands showcase vehicles, promote services, and build trust with customers through informative content and targeted advertising. A well-planned digital strategy ensures your brand appears in search results and social platforms where potential buyers are actively searching.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Key advantages include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Increased online visibility and brand awareness", i: Globe },
                     { t: "More qualified leads and inquiries", i: Target },
                     { t: "Higher website traffic and showroom visits", i: TrendingUp },
                     { t: "Stronger customer engagement", i: Users },
                     { t: "Better return on investment through measurable campaigns", i: BarChart3 }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
          </div>
        </div>

        {/* --- SECTION 3: SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Automotive Digital Marketing Services</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "Search Engine Optimization (SEO)", d: "SEO plays a crucial role in improving your automotive website’s ranking on Google. We optimize your website with relevant keywords such as car dealership near me, auto repair services, buy cars online, and automotive spare parts.", i: Search },
              { t: "Social Media Marketing", d: "Social media platforms like Instagram, Facebook, and YouTube are powerful channels for showcasing vehicles, promotions, and customer testimonials. Visual content such as car walkthrough videos, test drives, and service tips helps build trust and engagement.", i: Instagram },
              { t: "Paid Advertising & Lead Gen", d: "Paid advertising allows automotive businesses to reach targeted audiences quickly. We create high-performance campaigns that promote your vehicles and services to people actively searching for automotive solutions.", i: Zap },
              { t: "Content Marketing", d: "Informative content builds trust and positions your brand as an industry expert. We create blogs, vehicle guides, maintenance tips, and automotive news content that educates customers while improving SEO rankings.", i: FileText },
              { t: "Email & WhatsApp Marketing", d: "Customer communication is essential in the automotive industry for service reminders, offers, and promotions. We design personalized email and WhatsApp marketing campaigns that keep customers engaged and encourage repeat business.", i: Mail }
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
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-center text-white">Benefits of Automotive Digital Marketing</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Increase online vehicle inquiries and test drive bookings", i: Car },
                { t: "Generate more leads and conversions", i: Target },
                { t: "Improve dealership visibility on search engines", i: MapPin },
                { t: "Enhance brand trust through reviews and content", i: ShieldCheck },
                { t: "Reach targeted audiences with precision marketing", i: Users },
                { t: "Track campaign performance with real-time analytics", i: BarChart3 }
              ].map((feat, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl flex gap-4 items-center group hover:bg-black transition-colors">
                  <feat.i className="text-primary shrink-0" size={28} />
                  <span className="text-[12px] font-black uppercase tracking-widest text-gray-300">{feat.t}</span>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-gray-500 font-medium italic uppercase tracking-widest text-xs">
              Digital marketing ensures that your automotive business stays competitive while maximizing growth opportunities in the online marketplace.
            </p>
          </div>
        </div>

        {/* --- SECTION 5: WHO CAN BENEFIT --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-left">
           <div className="grid lg:grid-cols-2 gap-16">
              <div>
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
                    Who Can Benefit from Automotive Marketing Services?
                 </h2>
                 <div className="space-y-4">
                    {[
                      "Car & Bike Dealerships",
                      "Auto Repair & Service Centers",
                      "Spare Parts & Accessories Stores",
                      "Automotive Manufacturers",
                      "Electric Vehicle Companies",
                      "Car Rental & Fleet Management Businesses"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                 </div>
                 <p className="mt-8 text-primary font-black uppercase tracking-widest text-lg italic">
                    We customize strategies based on your business goals, location, and target audience to ensure maximum results.
                 </p>
              </div>
              <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Why Choose Professional Automotive Digital Marketing?</h2>
                 <p className="text-gray-300 text-sm leading-relaxed mb-6">
                    The automotive market is highly competitive, and customers expect detailed information before making decisions. Professional digital marketing helps your brand deliver the right message to the right audience at the right time.
                 </p>
                 <p className="text-gray-300 text-sm leading-relaxed">
                    With a combination of data-driven strategies, creative campaigns, and performance marketing, we help automotive businesses increase brand visibility, generate leads, and improve customer loyalty. Our goal is to help you grow your automotive brand through innovative and result-oriented digital marketing solutions.
                 </p>
              </div>
           </div>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white leading-tight">Grow Your Automotive Business</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             Whether you run a car dealership, auto repair service, spare parts business, or automotive brand, a strong online presence is essential for attracting potential customers and increasing sales.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Start My Marketing Campaign <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default AutomotiveServices;