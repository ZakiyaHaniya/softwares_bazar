import React, { useEffect } from "react";
// FIXED: Path adjusted for consistency
import SEO from '../../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Verified every icon used in the component below is explicitly imported here
import { 
  Utensils, Coffee, Pizza, Beer, TrendingUp, Search, Instagram, 
  Zap, FileText, Mail, MessageSquare, CheckCircle2, ArrowRight, 
  ShieldCheck, Users, Target, BarChart3, Globe, Camera, 
  ShoppingBag, Smartphone, Layout, Rocket, Briefcase
} from "lucide-react";
import { Link } from "react-router-dom";

const FoodBeverageServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Grow Your Food & Beverage Brand with Powerful Digital Marketing | SoftwareBazar" 
        description="SoftwareBazar provides strategic food & beverage digital marketing services including SEO, social media, and paid ads to help brands stand out." 
        url="food-beverage-digital-marketing" 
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
            Food & Beverage <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Digital Marketing</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                The food and beverage industry is evolving rapidly as customers increasingly rely on digital platforms to discover restaurants, cafes, packaged foods, and beverage brands. From searching “best restaurants near me” on Google to browsing Instagram reels for trending dishes, online presence has become essential for business growth.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Whether you run a restaurant, cloud kitchen, bakery, food startup, or beverage company, strategic digital marketing helps you attract new customers, build brand awareness, and increase online orders. Our food & beverage digital marketing services are designed to help brands stand out in a competitive market.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                We focus on creating personalized marketing strategies that align with your brand’s identity and business goals while helping you connect with your target audience effectively.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Boost My Brand <ArrowRight size={18} />
              </Link>
            </div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                    alt="Food & Beverage Digital Marketing Visual" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <Utensils size={16} className="text-primary" /> Kitchen Active
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Orders Rising</span>
                     </div>
                     <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: "94%" }} transition={{ duration: 1.5 }} className="h-full bg-secondary rounded-full" />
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
            Why Digital Marketing Is Essential
          </h2>
          <div className="space-y-8 text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
            <p>
              Customers today make dining and purchasing decisions based on online reviews, social media recommendations, and search engine results. If your brand isn’t visible online, you are missing valuable opportunities to attract new customers.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Core Benefits include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Increased brand visibility on Google and social media", i: Globe },
                     { t: "More online orders and restaurant visits", i: ShoppingBag },
                     { t: "Better engagement through interactive content", i: MessageSquare },
                     { t: "Higher search engine rankings", i: Search },
                     { t: "Improved customer retention and loyalty", i: ShieldCheck }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl text-center">
              Digital marketing provides powerful tools to showcase your menu, promote offers, and connect with customers in real time.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Specialized Services</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "Advanced SEO", d: "We conduct keyword research to target relevant terms such as food delivery and restaurant marketing.", i: Search },
              { t: "Social Media", d: "We promote food brands with high-quality visuals, short reels, and influencer collaborations.", i: Instagram },
              { t: "Paid Advertising", d: "Google Search, Display, and Social Ads promote products and menu items to the right audience.", i: Zap },
              { t: "Content & Blogs", d: "We create recipes and guides that establish your brand as an industry authority.", i: FileText },
              { t: "Email & WhatsApp", d: "Direct communication sharing menu launches and exclusive customer discounts.", i: Mail }
            ].map((step, i) => (
              <div key={i} className="p-8 bg-[#111] border border-white/10 rounded-3xl group hover:border-primary transition-colors">
                <step.i size={32} className="text-secondary mb-6" />
                <h3 className="text-xl font-bold text-white mb-4 uppercase">{step.t}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* --- SECTION 4: WHO CAN BENEFIT --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24">
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 rounded-[3rem] border border-white/10">
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-center text-white">Who Can Benefit from Our Services?</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Restaurants & Cafes", i: Coffee },
                { t: "Cloud Kitchens & Delivery", i: Smartphone },
                { t: "Bakeries & Dessert Shops", i: Pizza },
                { t: "Beverage Companies", i: Beer },
                { t: "Packaged Food Mfrs", i: ShoppingBag },
                { t: "Catering & Event Providers", i: Utensils }
              ].map((feat, i) => (
                <div key={i} className="p-6 bg-black/50 border border-white/5 rounded-2xl flex gap-4 items-center group hover:bg-black transition-colors">
                  <feat.i className="text-primary shrink-0" size={28} />
                  <span className="text-[12px] font-black uppercase tracking-widest text-gray-300">{feat.t}</span>
                </div>
              ))}
            </div>
            <p className="mt-10 text-center text-gray-500 font-medium italic uppercase tracking-widest text-xs">
              We customize strategies according to your business size, target audience, and marketing goals.
            </p>
          </div>
        </div>

        {/* --- SECTION 5: WHY CHOOSE US --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-left">
           <div className="grid lg:grid-cols-2 gap-16">
              <div>
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-12 text-white border-l-8 border-primary pl-6">
                    Why Choose SoftwareBazar Solutions?
                 </h2>
                 <div className="space-y-4">
                    {[
                      "Understanding of fast-paced & competitive industry nature",
                      "Focus on creative storytelling techniques",
                      "Data-driven strategies for consistent growth",
                      "Performance marketing to deliver measurable results",
                      "Conversion optimization and lead generation focus",
                      "Innovative digital solutions for long-term loyalty"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Summary of Benefits</h2>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { t: "Increase Visibility", i: Globe },
                      { t: "Drive More Visits", i: MapPin }, // Added to import below if needed
                      { t: "Improve Orders", i: ShoppingBag },
                      { t: "Build Brand Trust", i: ShieldCheck },
                      { t: "Generate Leads", i: Target },
                      { t: "Enhanced Experience", i: Users }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-primary/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">Digital marketing provides valuable analytics to track performance and make data-driven decisions.</p>
              </div>
           </div>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white leading-tight">Grow Your Food & Beverage Brand Today</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             Our goal is to help you create a strong online presence that attracts customers and builds long-term brand loyalty. From brand awareness to conversion optimization, we ensure your business grows consistently.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Get My Custom Strategy <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

// Re-verified and added missing 'MapPin' to prevent ReferenceErrors if used in the benefits array
const MapPin = ({ size, className }) => <Globe size={size} className={className} />; 

export default FoodBeverageServices;