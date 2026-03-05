import React, { useEffect } from "react";
import SEO from '../components/SEO'; // <--- IMPORT THIS
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  Share2, ThumbsUp, BarChart, Users, Megaphone, 
  Target, TrendingUp, Globe, MessageCircle, Layers 
} from "lucide-react";

// --- ANIMATION VARIANTS ---
const blurReveal = {
  hidden: { filter: "blur(10px)", opacity: 0, y: 20 },
  visible: { 
    filter: "blur(0px)", 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8 } 
  }
};

const flipCardVariant = {
  hidden: { rotateX: 90, opacity: 0 },
  visible: { 
    rotateX: 0, 
    opacity: 1,
    transition: { type: "spring", stiffness: 50, damping: 20 }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

// --- COMPONENTS ---

const ApproachCard = ({ icon: Icon, title, desc }) => (
  <motion.div
    variants={flipCardVariant}
    className="group relative p-8 bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden hover:border-primary/50 transition-colors duration-300"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    
    <div className="w-14 h-14 bg-black border border-white/20 rounded-xl flex items-center justify-center mb-6 text-white group-hover:text-primary group-hover:scale-110 transition-all duration-300 shadow-[0_0_20px_rgba(0,0,0,0.5)] relative z-10">
      <Icon size={28} />
    </div>
    
    <h3 className="text-xl font-bold text-white mb-3 relative z-10">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed relative z-10">{desc}</p>
  </motion.div>
);

const StatItem = ({ number, text }) => (
  <div className="flex items-center gap-4 bg-white/5 p-4 rounded-lg border border-white/5">
    <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">
      {number}
    </div>
    <span className="text-gray-300 text-sm font-medium">{text}</span>
  </div>
);

const DigitalMarketing = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO title="Digital Marketing Services" description="Performance-driven digital marketing: SEO, SMO, PPC, content and growth strategies to increase traffic and conversions." url="digital-marketing" />
      {/* --- FIXED BACKGROUND --- */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div style={{ y: y1 }} className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px]" />
        <motion.div style={{ y: y2 }} className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[150px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
        <div className="absolute inset-0 bg-black -z-10" /> 
      </div>

      <div className="relative z-10 pt-28 pb-20 min-h-screen text-white">
        <div className="max-w-[1400px] mx-auto px-6">
          {/* --- MAIN CONTENT --- */}
          <div className="space-y-20">
            
            {/* 1. HERO SECTION (Blur Reveal) */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={blurReveal}
              className="relative"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1 mb-6 border border-primary/30 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase">
                <Share2 size={12} /> Social Media Optimization
              </div>
              <h1 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
                Grow Engagement with <br /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  Social Media
                </span>
              </h1>
              <p className="text-lg text-gray-300 leading-relaxed max-w-3xl border-l-4 border-primary pl-6">
                In today’s digitally connected world, SMO has become a cornerstone for brands. At <span className="text-white font-bold">SoftwaresBazar</span>, we specialize in crafting strategic SMO services that help you reach the right audience, foster meaningful interactions, and drive business growth.
              </p>
            </motion.div>

            {/* 2. WHY SMO MATTERS (Grid List) */}
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <motion.div 
                 initial={{ opacity: 0, x: -30 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
              >
                <h2 className="text-3xl font-bold mb-6">Why <span className="text-primary">SMO Matters?</span></h2>
                <p className="text-gray-400 mb-8">
                  Social platforms are dynamic hubs where conversations are born. Effective SMO ensures your brand is part of that conversation.
                </p>
                <div className="space-y-4">
                  <StatItem number="1" text="Increase reach and exposure" />
                  <StatItem number="2" text="Strengthen brand credibility" />
                  <StatItem number="3" text="Encourage engagement (likes, shares)" />
                  <StatItem number="4" text="Drive traffic back to your website" />
                  <StatItem number="5" text="Support overall digital goals" />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative h-[400px] bg-gradient-to-br from-[#111] to-black border border-white/10 rounded-3xl flex items-center justify-center p-8 group overflow-hidden"
              >
                 {/* Animated Social Icons bg */}
                 <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
                 
                 <div className="relative z-10 text-center">
                   <ThumbsUp size={80} className="mx-auto text-white/20 mb-6 group-hover:text-primary transition-colors duration-500 group-hover:scale-110" />
                   <h3 className="text-2xl font-bold text-white mb-2">Build Trust</h3>
                   <p className="text-gray-500 text-sm">Through authentic engagement</p>
                 </div>
              </motion.div>
            </div>

            {/* 3. OUR APPROACH (3D Flip Cards) */}
            <div>
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
                <h2 className="text-3xl font-bold">Our SMO Approach</h2>
              </div>

              <motion.div 
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                <ApproachCard 
                  icon={Users}
                  title="Profile Optimization"
                  desc="We ensure your profiles (Facebook, Instagram, LinkedIn) are complete, branded, and SEO-friendly with keyword-rich descriptions."
                />
                <ApproachCard 
                  icon={MessageCircle}
                  title="Content Strategy"
                  desc="We develop a tailored content calendar. Engaging posts, visuals, videos, and captions aligned with your brand voice."
                />
                <ApproachCard 
                  icon={Share2}
                  title="Community Management"
                  desc="We don’t just post and forget. We monitor comments and respond in timely, personality-driven ways to foster connections."
                />
                <ApproachCard 
                  icon={Megaphone}
                  title="Social Campaigns"
                  desc="Contests, influencer tie-ups, or hashtag challenges. We plan campaigns that amplify reach and get people involved."
                />
                <ApproachCard 
                  icon={BarChart}
                  title="Performance Tracking"
                  desc="We monitor key metrics—reach, impressions, engagement—and use data to refine. What works gets amplified."
                />
              </motion.div>
            </div>

            {/* 4. WHY CHOOSE US (Highlight Box) */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#050505] border border-white/10 rounded-3xl p-10 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
              
              <h2 className="text-3xl font-bold mb-10 text-center">Why Choose <span className="text-primary">SoftwaresBazar?</span></h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <Target className="text-primary flex-shrink-0" size={32} />
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Experience & Expertise</h4>
                    <p className="text-gray-400 text-sm">Hands-on experience across multiple industries and platforms.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Layers className="text-secondary flex-shrink-0" size={32} />
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Customized Strategy</h4>
                    <p className="text-gray-400 text-sm">Every brand gets a plan tailored to its audience and market dynamics.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <TrendingUp className="text-primary flex-shrink-0" size={32} />
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Transparent Reporting</h4>
                    <p className="text-gray-400 text-sm">Regular reports and insights so you always know your performance.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Globe className="text-secondary flex-shrink-0" size={32} />
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Holistic Integration</h4>
                    <p className="text-gray-400 text-sm">We coordinate SMO with SEO, content, and email marketing for better results.</p>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </>
  );
};

export default DigitalMarketing;