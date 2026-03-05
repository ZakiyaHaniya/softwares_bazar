import { motion } from "framer-motion";
import TiltCard from "./TiltCard";
import { Target, Rocket } from "lucide-react";

const About = () => {
  return (
    <section id="aboutus" className="py-24 bg-black relative overflow-hidden">
      
      {/* Ambient Background Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 pt-8 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT SIDE: Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Header Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-6">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="text-secondary text-xs font-bold tracking-widest uppercase">About Our Agency</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
              Softwaresbazar Development <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">
                & Digital Marketing Agency
              </span>
            </h2>
            
            <p className="text-lg text-gray-400 italic mb-8 border-l-4 border-primary pl-4">
              "Where innovation meets excellence in digital transformation."
            </p>
            
            <p className="text-gray-400 mb-8 leading-relaxed">
              Founded in <strong className="text-white">2016</strong> and headquartered in <strong className="text-white">New Delhi, India</strong>, Softwaresbazar is a full-service IT and digital agency committed to helping businesses thrive in today's fast-paced online world.
            </p>
            
            {/* 3D Tilt Cards for Mission & Vision */}
            <div className="space-y-6">
              <TiltCard className="w-full">
                <div className="bg-[#0a0a0a] border border-white/10 hover:border-primary/50 p-6 rounded-2xl transition-all duration-300 group">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary group-hover:bg-primary group-hover:text-black transition-colors">
                      <Rocket size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-2">Our Mission</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        To empower businesses—big or small—with intuitive, scalable, and impactful digital solutions.
                      </p>
                    </div>
                  </div>
                </div>
              </TiltCard>

              <TiltCard className="w-full">
                <div className="bg-[#0a0a0a] border border-white/10 hover:border-secondary/50 p-6 rounded-2xl transition-all duration-300 group">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-secondary/10 rounded-lg text-secondary group-hover:bg-secondary group-hover:text-black transition-colors">
                      <Target size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-2">Our Vision</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        To be recognized as a trusted partner across industries, known for innovation, quality, and integrity.
                      </p>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          </motion.div>

          {/* RIGHT SIDE: 3D Visual Composition */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative perspective-1000"
          >
            <div className="relative z-10 w-full h-600px bg-linear-to-br from-gray-900 to-black rounded-3xl border border-white/10 overflow-hidden shadow-2xl group flex flex-col items-center justify-center text-center p-8">
                
              {/* Animated Grid Background */}
              <div className="absolute inset-0 bg-linear-linear(rgba(0,194,255,0.05)_1px,transparent_1px),linear-linear(90deg,rgba(0,194,255,0.05)_1px,transparent_1px) bg-size:40px_40px opacity-50" />
              
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-32 h-32 mb-6 rounded-full bg-linear-to-r from-primary to-secondary p-1 z-10"
              >
                <div className="w-full h-full bg-black rounded-full flex items-center justify-center">
                   <span className="text-4xl">🚀</span>
                </div>
              </motion.div>
              
              <h3 className="text-3xl font-bold text-white mb-2 z-10">Since 2016</h3>
              <p className="text-gray-400 z-10">Transforming Ideas into Digital Reality</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;