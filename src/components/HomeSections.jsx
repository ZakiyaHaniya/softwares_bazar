import { motion } from "framer-motion";
import TiltCard from "./TiltCard";
import { Play } from "lucide-react";


// 1. Specialists Section (image_cc0039.jpg)
export const Specialists = () => (
  <section className="py-24 bg-black relative">
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
      {/* Image Side with Video Play Button */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="relative group"
      >
        <div className="absolute -inset-2 bg-linear-to-r from-primary to-secondary rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-500" />
        <div className="relative h-400px bg-gray-900 rounded-xl overflow-hidden flex items-center justify-center border border-white/10">
          <div className="w-20 h-20 bg-black/50 backdrop-blur rounded-full flex items-center justify-center border border-white/20 cursor-pointer group-hover:scale-110 transition-transform">
            <Play className="text-white fill-white ml-1" />
          </div>
          {/* Add your actual image here: <img src="..." /> */}
        </div>
      </motion.div>

      {/* Text Content */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl relative z-10 lg:-ml-20 lg:mt-20"
      >
        <h2 className="text-4xl font-black text-gray-900 mb-4">
          We Are Specialists <br /> In <span className="text-primary">Business Way</span>
        </h2>
        <p className="text-gray-600 mb-6 leading-relaxed">
          We believe that success is achieved through a highly collaborative interaction, so that we can work together to identify and evaluate opportunities beyond your current operations.
        </p>
        <div className="h-1 w-20 bg-secondary rounded-full" />
      </motion.div>
    </div>
  </section>
);

// 2. Testimonials Section (image_cbfc76.png)
export const Testimonials = () => (
  <section className="py-24 bg-[#050505] border-y border-white/5">
    <div className="max-w-4xl mx-auto px-6 text-center">
      <div className="text-6xl text-primary font-serif mb-6">“</div>
      <h3 className="text-2xl md:text-3xl font-light text-white mb-8 italic leading-relaxed">
        This is due to their excellent service, competitive pricing and customer support. It's thoroughly refreshing to get such a personal touch.
      </h3>
      <div>
        <h4 className="text-xl font-bold text-white">Angilina Marker</h4>
        <span className="text-primary text-sm uppercase tracking-widest">Business CEO</span>
      </div>
      
      {/* Client Logos Strip */}
      <div className="mt-16 flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
        {/* Placeholders for logos (PSOF, GC Global, etc) */}
        {['PSOF', 'GC Global', 'Ana\'z Herbals', 'Dome Moda'].map(logo => (
          <span key={logo} className="text-xl font-bold text-white border border-white/20 px-4 py-2 rounded">{logo}</span>
        ))}
      </div>
    </div>
  </section>
);

// 3. Blog Section (image_9a317a.png)
export const Blog = () => (
  <section className="py-24 bg-black">
    <div className="max-w-7xl mx-auto px-6">
      <motion.div className="mb-12">
        <h2 className="text-4xl font-black text-white uppercase">Read Now Our Latest <br /><span className="text-primary">News & Articles</span></h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {[1, 2, 3].map((item) => (
          <TiltCard key={item}>
            <div className="bg-#0a0a0a border border-white/10 rounded-xl overflow-hidden group">
              <div className="h-48 bg-gray-900 relative">
                <div className="absolute top-4 left-4 bg-black/80 text-white text-xs px-3 py-1 rounded">Digital Marketing</div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-gray-500 text-xs mb-3">
                  <span>📅 December 11, 2023</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                  What is Digital Marketing and how it will help me to grow my business?
                </h3>
                <button className="text-sm font-bold text-primary uppercase tracking-wider border-b border-primary pb-1 hover:text-white hover:border-white transition-all">
                  Learn More
                </button>
              </div>
            </div>
          </TiltCard>
        ))}
      </div>
    </div>
  </section>
);