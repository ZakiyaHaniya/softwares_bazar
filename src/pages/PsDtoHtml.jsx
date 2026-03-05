import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
import { 
  Code, Smartphone, Layout, Zap, CheckCircle2, 
  ArrowRight, ShieldCheck, Search, Layers, Globe, 
  Database, Monitor
} from "lucide-react";
import { Link } from "react-router-dom";

const PsdToHtml = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="PSD to HTML Conversion Services | SoftwareBazar" 
        description="Professional PSD to HTML conversion services in Delhi NCR and Noida. We turn your static PSD designs into pixel-perfect, SEO-friendly, and responsive HTML websites." 
        url="psd-to-html" 
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Poppins']">
        
        {/* --- MAIN CONTENT START --- */}
        {/* REDUCED GAP: pt-6 */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-24">
          
          {/* --- HERO SECTION --- */}
          <div className="mb-24">
            
            {/* 1. Centered Heading (Single Line on Desktop) */}
            <motion.h1 
              initial={{ opacity: 0, y: -20 }} 
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              // REDUCED GAP: mb-8
              className="text-3xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight text-center"
            >
              PSD to HTML <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Conversion Services</span>
            </motion.h1>

            {/* 2. Split Layout for Content & Image */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              
              {/* Left Column: Text Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  In the digital world, a well-designed layout is only valuable when it is converted into clean, responsive, and high-performance code. At SoftwareBazar, we provide professional PSD to HTML conversion services in Delhi NCR and Noida, turning your static PSD designs into pixel-perfect, SEO-friendly, and responsive HTML websites.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Our expert developers ensure that every PSD design is converted into W3C-validated HTML5/CSS3 code, optimized for speed, usability, and search engine performance.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Start Project <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop" 
                      alt="PSD to HTML Code" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    
                    {/* Dark Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    {/* Floating UI Badge */}
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Code size={16} className="text-primary" /> Clean Code
                          </div>
                          <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                          </div>
                       </div>
                       <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: "95%" }}
                            transition={{ duration: 1.5, delay: 0.5 }}
                            className="h-full bg-secondary rounded-full" 
                          />
                       </div>
                    </div>
                 </div>

                 {/* Decorative Glow */}
                 <div className="absolute -inset-6 bg-secondary/20 blur-3xl -z-10 rounded-full opacity-40 animate-pulse" />
              </motion.div>
            </div>
          </div>

          <div className="w-full h-px bg-white/10 mb-20" />

          {/* Section 1: Trusted Company */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Trusted PSD to HTML Company in Delhi NCR & Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              SoftwareBazar is a reliable PSD to HTML conversion company in Noida, serving businesses across Delhi NCR. We help startups, agencies, designers, and enterprises convert their designs into fully functional, cross-browser compatible websites.
            </p>
            <p className="font-bold text-white text-xl">
              Whether you need PSD to HTML5 conversion, PSD to responsive HTML, or PSD to Bootstrap HTML, our team delivers high-quality results with fast turnaround time.
            </p>
          </div>

          {/* Section 2: Why Choose Us */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar for PSD to HTML Conversion?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             Choosing the right development partner ensures accuracy, speed, and scalability. Here’s why SoftwareBazar stands out:
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-20">
            {[
              "Experienced PSD to HTML developers in Delhi NCR",
              "Pixel-perfect conversion with attention to detail",
              "Responsive & mobile-friendly HTML design",
              "Clean, SEO-friendly & lightweight code",
              "Cross-browser compatibility (Chrome, Firefox, Safari, Edge)",
              "Fast loading & optimized performance",
              "Affordable PSD to HTML services in Noida",
              "100% manual coding (no auto converters)"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 font-black uppercase tracking-widest text-sm mb-24">
            We focus on quality that supports long-term business growth.
          </p>

          {/* Section 3: Our Services */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our PSD to HTML Design Services
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Code size={32} className="text-secondary" /> PSD to HTML5/CSS3 Conversion
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We convert your PSD files into semantic HTML5 and CSS3 code, ensuring modern structure, flexibility, and future scalability.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Smartphone size={32} className="text-primary" /> Responsive PSD to HTML Conversion
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our responsive PSD to HTML services in Delhi NCR ensure your website adapts seamlessly to mobiles, tablets, laptops, and desktops.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-secondary" /> PSD to Bootstrap HTML
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We provide PSD to Bootstrap conversion in Noida for faster development, reusable components, and scalable layouts.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Search size={32} className="text-primary" /> PSD to SEO-Friendly HTML
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">All our conversions are optimized for on-page SEO, helping your website rank better on Google from the start.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <ShieldCheck size={32} className="text-secondary" /> PSD to HTML for Business Websites
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We convert complex designs into high-performance business websites with clean UI and smooth user experience.</p>
              </div>
          </div>

          {/* Section 4: SEO Optimized Code */}
          <h2 className="text-2xl md:text-4xl font-black uppercase mb-8 text-white">
            SEO-Optimized & Performance-Driven HTML Code
          </h2>
          <p className="text-gray-300 mb-10 text-lg leading-relaxed">
            At SoftwareBazar, we don’t just convert designs — we optimize them for search engines and performance. Our PSD to HTML coding includes:
          </p>

          <div className="grid md:grid-cols-2 gap-x-12 gap-y-6 mb-12">
            {[
              "Clean & structured HTML markup", "Optimized CSS & JS files", 
              "Proper heading hierarchy", "Image optimization & alt tags", 
              "Fast page loading speed", "Mobile-first design approach"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                <h4 className="text-lg md:text-xl font-medium text-gray-200">{text}</h4>
              </div>
            ))}
          </div>
          <p className="text-base text-primary font-bold italic mb-24 uppercase tracking-widest border-l-4 border-primary pl-4">This makes your website Google-friendly and user-friendly.</p>

          {/* Section 5: Affordable Services */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white">Affordable PSD to HTML Conversion Services in Noida</h2>
            <p className="text-gray-300 mb-8 text-lg">We offer cost-effective PSD to HTML services in Delhi NCR without compromising on quality. Our flexible pricing models are ideal for:</p>
            <ul className="flex flex-wrap gap-4 text-sm font-bold uppercase tracking-widest text-secondary mb-8">
              <li className="bg-black px-6 py-3 rounded-full border border-white/10">Designers & agencies</li>
              <li className="bg-black px-6 py-3 rounded-full border border-white/10">Startups & small businesses</li>
              <li className="bg-black px-6 py-3 rounded-full border border-white/10">Large enterprises</li>
            </ul>
            <p className="text-base text-gray-400 font-medium italic">You get high-quality code, quick delivery, and full support.</p>
          </div>

          {/* Section 6: Why It Matters */}
          <div className="text-center mb-24">
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-8 text-white">Why PSD to HTML Conversion Matters for Your Website</h2>
            <p className="text-gray-400 mb-16 text-lg max-w-5xl mx-auto leading-relaxed">
              A PSD file is only a design. Converting it properly into HTML ensures:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
              {[
                { t: "Faster Loading", i: Zap },
                { t: "Better SEO", i: Search },
                { t: "Cross-Browser", i: Globe },
                { t: "Responsive", i: Smartphone },
                { t: "Lead Gen", i: Layers }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-4 p-6 bg-white/5 rounded-2xl border border-white/5">
                   <item.i className="text-primary" size={32} />
                   <p className="text-xs md:text-sm font-black uppercase tracking-widest text-gray-300 text-center leading-tight">{item.t}</p>
                </div>
              ))}
            </div>
            <p className="mt-12 text-sm text-gray-500 font-bold uppercase tracking-widest">Our PSD to HTML conversion services in Noida ensure your website performs as good as it looks.</p>
          </div>

          {/* FINAL CTA */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Started with SoftwareBazar Today</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              If you’re searching for a professional PSD to HTML company in Delhi NCR & Noida, SoftwareBazar is your ideal partner. We convert your designs into high-quality, responsive, and SEO-optimized HTML websites.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Launch My Project <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default PsdToHtml;