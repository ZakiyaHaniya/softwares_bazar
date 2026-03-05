import React, { useEffect } from "react";
// FIXED: Updated import path as requested
import SEO from '../../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  Scissors, Sparkles, Smile, Star, Layout, Smartphone, Calendar, 
  Image, Search, Instagram, Facebook, Youtube, Megaphone, PenTool, 
  Zap, MapPin, TrendingUp, Users, CheckCircle2, ShieldCheck, 
  Brush, Feather, Droplet, ArrowRight, BarChart3, Heart
} from "lucide-react";
import { Link } from "react-router-dom";

const BeautyServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Grow Your Beauty & Personal Care Brand with Creative Digital Solutions | SoftwareBazar" 
        description="SoftwareBazar provides the best beauty & personal care website design and digital marketing services in Delhi NCR, helping brands reach customers searching for beauty services." 
        url="beauty-personal-care-marketing-services" 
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
            Beauty & <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Personal Care</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                The beauty and personal care industry is one of the fastest-growing and most competitive markets today. Customers search online for salons, skincare clinics, cosmetic brands, makeup artists, and wellness services before making decisions. Whether you run a beauty salon, cosmetic brand, skincare clinic, or personal care startup, having a strong online presence is essential to attract clients and grow your business.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                SoftwareBazar provides the best beauty & personal care website design and digital marketing services in Delhi NCR, helping brands reach customers searching for beauty services near me, best salon in Noida, and personal care services in Delhi NCR. Our digital solutions focus on building visually attractive websites and running performance-driven marketing campaigns that increase brand awareness and client bookings.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Glam Up My Brand <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                    alt="Beauty Salon and Skincare Digital Marketing" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <Scissors size={16} className="text-primary" /> Salon Open
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Bookings Full</span>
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
            Why Beauty & Personal Care Businesses Need Digital Marketing
          </h2>
          <div className="space-y-8 text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
            <p>
              Today’s customers rely on online reviews, social media, and Google searches before choosing beauty services or products. A professional website combined with strong SEO and marketing strategies helps you showcase your services and build trust with potential customers.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Digital marketing helps beauty brands to:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Increase appointment bookings and product sales", i: TrendingUp },
                     { t: "Improve visibility for beauty services near me", i: Search },
                     { t: "Promote new services, offers, and beauty products", i: Megaphone },
                     { t: "Build brand recognition and customer trust", i: ShieldCheck },
                     { t: "Reach local customers in Delhi NCR & Noida", i: MapPin },
                     { t: "Our goal is to help your beauty business stand out and grow consistently online.", i: BarChart3 }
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
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Beauty & Personal Care Services</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "Custom Beauty Website Development", d: "We design modern, elegant, and responsive websites for beauty salons, skincare brands, and personal care businesses.", i: Layout },
              { t: "SEO Services", d: "Search engine optimization helps your beauty website rank higher for keywords such as best beauty salon near me, skincare clinic in Noida, and personal care services Delhi NCR.", i: Search },
              { t: "Social Media Marketing", d: "Social media platforms like Instagram, Facebook, and YouTube are essential for beauty businesses. We create visually appealing content that highlights your services, products, and transformations.", i: Instagram },
              { t: "Paid Advertising", d: "We create targeted advertising campaigns that reach customers searching for beauty salons near me and best personal care services in Delhi NCR.", i: Zap },
              { t: "Content Marketing", d: "Creative and informative content helps beauty brands connect with their audience and build trust. We create SEO-friendly content that improves search rankings and enhances brand image.", i: PenTool }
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
                { t: "Beauty Salons & Makeup Artists", i: Scissors },
                { t: "Skincare Clinics & Dermatology Centers", i: Sparkles },
                { t: "Cosmetic & Personal Care Brands", i: Brush },
                { t: "Spa & Wellness Centers", i: Droplet },
                { t: "Hair Studios & Nail Salons", i: Feather },
                { t: "Beauty Influencers & Trainers", i: Star }
              ].map((feat, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl flex gap-4 items-center group hover:bg-black transition-colors">
                  <feat.i className="text-primary shrink-0" size={28} />
                  <span className="text-[12px] font-black uppercase tracking-widest text-gray-300">{feat.t}</span>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-gray-500 font-medium italic uppercase tracking-widest text-xs">
              Organic Skincare Product Businesses also benefit significantly from our services.
            </p>
          </div>
        </div>

        {/* --- SECTION 5: WHY CHOOSE US --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-left">
           <div className="grid lg:grid-cols-2 gap-16">
              <div>
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
                    Benefits of Choosing SoftwareBazar
                 </h2>
                 <div className="space-y-4">
                    {[
                      "Professional beauty website design",
                      "Increased online bookings and product sales",
                      "Improved Google rankings for beauty services near me",
                      "Customized marketing strategies for salons & brands",
                      "Strong social media growth and engagement",
                      "Long-term digital brand development"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Key Features</h2>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { t: "Service showcase", i: Layout },
                      { t: "Online appointment booking", i: Calendar },
                      { t: "Portfolio galleries", i: Image },
                      { t: "Mobile-friendly design", i: Smartphone },
                      { t: "SEO-ready structure", i: Search },
                      { t: "Fast-loading pages", i: Zap }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-primary/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">Our solutions help your beauty business attract more clients and build a strong digital presence.</p>
              </div>
           </div>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white leading-tight">Grow Your Beauty Brand</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             Our solutions help your beauty business attract more clients and build a strong digital presence.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Start My Transformation <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default BeautyServices;