import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
// FIXED: Added Palette, Code, Cloud, and Briefcase to the imports
import { 
  Target, Eye, Globe, Smartphone, ShoppingCart, TrendingUp, 
  Award, Users, Clock, Zap, CheckCircle, Palette, Code, Cloud, Briefcase 
} from "lucide-react";
import SEO from '../components/SEO';

// --- INLINE TILT CARD (If you don't have a separate file) ---
const Card3D = ({ children, className }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
      className={`relative ${className}`}
    >
      {children}
    </motion.div>
  );
};

// --- EXPANDED DATA ---
const services = [
  {
    icon: Globe,
    title: "Website Design & Development",
    desc: "From sleek UI/UX to robust backends, we build websites that reflect your brand and serve your users perfectly."
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    desc: "Native and cross-platform mobile apps tailored to your business logic, ensuring smooth performance on iOS & Android."
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Solutions",
    desc: "Storefront design, payment integration, and inventory management to create high-converting online shops."
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    desc: "Comprehensive growth strategies including SEO, SMO, and PPC to elevate brand visibility and drive leads."
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "User-centric design philosophies that create intuitive, engaging, and aesthetically pleasing digital experiences."
  },
  {
    icon: Code,
    title: "Custom Software Development",
    desc: "Tailored enterprise software and SaaS products built to solve your specific business challenges and streamline operations."
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    desc: "Scalable cloud infrastructure setup, migration, and DevOps automation to ensure high availability and security."
  },
  {
    icon: Briefcase,
    title: "IT Consultancy",
    desc: "Strategic advice on digital transformation, technology stacks, and IT infrastructure to help you make informed decisions."
  }
];

const AboutPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // --- SCHEMA FOR ABOUT PAGE ---
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About Softwares Bazar",
    "description": "Learn about Softwares Bazar — our vision, mission and expertise in delivering software and digital services that help businesses excel.",
    "url": "https://softwaresbazar.com/about-us/",
    "image": "https://softwaresbazar.com/src/assets/logo.png",
    "author": "Softwares Bazar Team",
    "organization": "Softwares Bazar"
  };

  return (
    <>
      <SEO 
        title="About Softwares Bazar – Who We Are & Our Mission"
        description="Learn about Softwares Bazar — our vision, values, expertise in software & digital services, and how we help businesses grow with trusted solutions."
        url="about-us"
        schema={schema}
      />

      {/* --- MAIN CONTAINER --- */}
      <div className="pt-3 min-h-screen bg-black text-white overflow-hidden relative">
        
        {/* BACKGROUND PARTICLES */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[120px]" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
        </div>

        {/* 1. HERO SECTION */}
        <div className="relative z-10 pt-16 pb-6 px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-1 mb-6 border border-primary/50 rounded-full bg-primary/10 text-primary text-sm font-bold tracking-widest uppercase">
              Since 2016
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
              Innovation Meets <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Excellence
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Softwaresbazar is a full-service IT and digital agency committed to helping businesses thrive. We align strategy, technology, and creativity to drive tangible results.
            </p>
          </motion.div>
        </div>

        {/* 2. JOURNEY & STATS */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-8 pb-16 border-t border-white/10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
              
              {/* Text Content */}
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <h2 className="text-3xl font-bold">Our Journey</h2>
                <div className="space-y-4 text-gray-400 text-lg leading-relaxed">
                  <p>
                    Founded in 2016 and headquartered in <span className="text-white font-bold">New Delhi, India</span>, Softwaresbazar started with a simple idea: to make digital transformation accessible and impactful.
                  </p>
                  <p>
                    Over the years, we have refined our approach to not just build software, but to build solutions. Solutions that look great, perform reliably, and help you navigate the fast-paced online world with confidence.
                  </p>
                </div>
              </motion.div>
              
              {/* Stats Box */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative h-[400px] bg-gradient-to-br from-[#111] to-black rounded-3xl border border-white/10 flex items-center justify-center overflow-hidden"
              >
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
                <div className="grid grid-cols-2 gap-8 relative z-10">
                   <div className="text-center">
                     <div className="text-4xl font-black text-primary mb-1">2016</div>
                     <div className="text-xs uppercase tracking-widest text-gray-500">Founded</div>
                   </div>
                   <div className="text-center">
                     <div className="text-4xl font-black text-blue-500 mb-1">500+</div>
                     <div className="text-xs uppercase tracking-widest text-gray-500">Projects</div>
                   </div>
                   <div className="text-center">
                     <div className="text-4xl font-black text-green-500 mb-1">98%</div>
                     <div className="text-xs uppercase tracking-widest text-gray-500">Retention</div>
                   </div>
                   <div className="text-center">
                     <div className="text-4xl font-black text-purple-500 mb-1">24/7</div>
                     <div className="text-xs uppercase tracking-widest text-gray-500">Support</div>
                   </div>
                </div>
              </motion.div>
          </div>
        </div>

        {/* 3. MISSION & VISION (Cards) */}
        <div className="relative z-10 py-20 bg-white/5">
           <div className="max-w-7xl mx-auto px-6">
              <div className="grid md:grid-cols-2 gap-10">
                  
                  {/* Mission Card */}
                  <Card3D className="bg-black p-10 rounded-3xl border-l-4 border-primary relative overflow-hidden group h-full">
                    <div className="absolute right-0 top-0 p-10 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
                      <Target size={150} />
                    </div>
                    <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center text-primary mb-6">
                      <Target size={32} />
                    </div>
                    <h3 className="text-3xl font-bold mb-4">Our Mission</h3>
                    <p className="text-gray-400 leading-relaxed">
                      To empower businesses—big or small—with intuitive, scalable, and impactful digital solutions. Whether it’s a website, mobile app, or marketing campaign, our goal is to elevate your presence.
                    </p>
                  </Card3D>

                  {/* Vision Card */}
                  <Card3D className="bg-black p-10 rounded-3xl border-l-4 border-blue-500 relative overflow-hidden group h-full">
                    <div className="absolute right-0 top-0 p-10 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
                      <Eye size={150} />
                    </div>
                    <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-500 mb-6">
                      <Eye size={32} />
                    </div>
                    <h3 className="text-3xl font-bold mb-4">Our Vision</h3>
                    <p className="text-gray-400 leading-relaxed">
                      To be recognized as a trusted partner across industries, known for innovation, quality, and integrity. We envision a future where every business can harness technology with confidence.
                    </p>
                  </Card3D>
              </div>
           </div>
        </div>

        {/* 4. WHAT WE DO (Services Grid) */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
           <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">What We Do</h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                At Softwaresbazar, our offerings span across several pillars of digital services.
              </p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((service, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative p-8 bg-[#111] border border-white/10 rounded-2xl hover:border-primary/50 transition-all duration-300 overflow-hidden"
                >
                   {/* Hover Gradient */}
                   <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
                   
                   <div className="flex items-start gap-6 relative z-10">
                      <div className="w-14 h-14 rounded-xl bg-black border border-white/20 flex items-center justify-center text-white group-hover:text-primary group-hover:border-primary group-hover:scale-110 transition-all duration-300 flex-shrink-0">
                         <service.icon size={28} />
                      </div>
                      <div>
                          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                          <p className="text-gray-400 text-sm leading-relaxed">
                            {service.desc}
                          </p>
                      </div>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>

        {/* 5. CTA / VALUES */}
        <div className="relative z-10 py-20 border-t border-white/10 bg-black">
           <div className="max-w-5xl mx-auto px-6 text-center">
              <h2 className="text-3xl md:text-5xl font-bold mb-8">
                Partner with <span className="text-primary">SoftwaresBazar</span>
              </h2>
              <p className="text-xl text-gray-400 mb-10 max-w-3xl mx-auto">
                We don't just deliver projects; we build relationships. Join us to transform your digital landscape.
              </p>
              <div className="flex justify-center gap-8 flex-wrap">
                 <div className="flex items-center gap-2 text-gray-300">
                   <Award className="text-primary" /> Quality First
                 </div>
                 <div className="flex items-center gap-2 text-gray-300">
                   <Users className="text-blue-500" /> Client Centric
                 </div>
                 <div className="flex items-center gap-2 text-gray-300">
                   <Zap className="text-yellow-500" /> Innovation
                 </div>
                 <div className="flex items-center gap-2 text-gray-300">
                   <Clock className="text-green-500" /> On-Time Delivery
                 </div>
              </div>
           </div>
        </div>

      </div>
    </>
  );
};

export default AboutPage;