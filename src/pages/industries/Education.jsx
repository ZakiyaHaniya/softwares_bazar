import React, { useEffect } from "react";
import SEO from '../../components/SEO'; 
import { motion } from "framer-motion";
// ABSOLUTE FIX: Added 'MessageSquare' to imports to fix the ReferenceError
import { 
  GraduationCap, BookOpen, School, MonitorPlay, Layout, Smartphone, 
  Code, Globe, Search, Megaphone, Mail, Share2, Target, Settings, 
  BarChart3, CheckCircle2, ShieldCheck, TrendingUp, Users, ArrowRight, 
  Rocket, Zap, Briefcase, Laptop, PenTool, Layers, MousePointer2,
  MessageSquare 
} from "lucide-react";
import { Link } from "react-router-dom";

const EducationServices = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Education Website & Digital Marketing Services | School & Coaching Marketing – SoftwareBazar" 
        description="SoftwareBazar provides professional education website development and digital marketing services in Delhi designed to help educational organizations reach more students." 
        url="education-website-digital-marketing" 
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
            Education <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Website & Marketing</span>
          </motion.h1>

          <div className="grid lg:grid-cols-2 gap-16 items-center text-left mt-16">
            {/* Left Column: Content */}
            <div>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                In today’s digital world, educational institutes, coaching centers, schools, and online learning platforms need a strong online presence to attract students and grow their brand. At SoftwareBazar, we provide professional education website development and digital marketing services in Delhi designed to help educational organizations reach more students and improve engagement.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                Our expert team creates user-friendly websites, SEO strategies, and online marketing campaigns tailored specifically for the education sector. Whether you run a school, college, coaching institute, or e-learning platform, our solutions help increase visibility, generate student inquiries, and build credibility.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                Grow My Institute <ArrowRight size={18} />
              </Link>
            </div>

            {/* Right Column: Visual (Reliable Pexels Image) */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-[#111] aspect-video group">
                  <img 
                    src="https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                    alt="Digital Education and Online Learning Platform" 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                     <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                          <GraduationCap size={16} className="text-primary" /> Admission Open
                        </div>
                        <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest animate-pulse">Enrollment Up</span>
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
            Why Digital Presence Is Important for Educational Institutes
          </h2>
          <div className="space-y-8 text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
            <p>
              Students and parents now search online before choosing any educational institute. A professional website and digital marketing strategy help institutions communicate their offerings clearly and attract the right audience.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest text-center">Benefits for education businesses include:</h3>
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                     { t: "Increased online visibility and student inquiries", i: Globe },
                     { t: "Better communication with parents and students", i: MessageSquare },
                     { t: "Professional brand image and credibility", i: ShieldCheck },
                     { t: "Online admission and course promotion", i: Megaphone },
                     { t: "Higher engagement through digital platforms", i: MousePointer2 },
                     { t: "Improved ranking on search engines", i: TrendingUp }
                  ].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 text-gray-300 text-sm font-medium uppercase">
                        <item.i size={20} className="text-secondary shrink-0" /> {item.t}
                     </div>
                  ))}
               </div>
            </div>
            <p className="font-bold text-white text-xl text-center">
              With a strong digital strategy, education providers can expand their reach beyond local areas.
            </p>
          </div>
        </div>

        {/* --- SECTION 3: WEB DEVELOPMENT SERVICES --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-primary">Our Education Website Services</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-5 gap-6 mt-12 text-left">
            {[
              { t: "School & College Design", d: "We create informative websites that showcase courses, faculty, admissions, and achievements.", i: School },
              { t: "Coaching Institute Websites", d: "Professional websites for coaching centers with course details, student testimonials, and enquiry forms.", i: BookOpen },
              { t: "E-Learning Platforms", d: "Custom platforms for online education, training programs, and digital learning solutions.", i: MonitorPlay },
              { t: "Student Portal Integration", d: "Features like login panels, course management, and online assignments to enhance learning.", i: Layers },
              { t: "Mobile-Friendly Design", d: "Our websites work perfectly on smartphones, tablets, and desktops for better user experience.", i: Smartphone }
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
            <h2 className="text-2xl md:text-4xl font-black uppercase mb-12 text-center text-white">Digital Marketing for Education</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Search Engine Optimization (SEO)", d: "For education websites.", i: Search },
                { t: "Social Media Marketing", d: "For coaching institutes.", i: Share2 },
                { t: "Google Ads & Paid Advertising", d: "Targeted campaigns.", i: Target },
                { t: "Lead Generation Campaigns", d: "For student admissions.", i: Users },
                { t: "Content Marketing & Blogs", d: "For educational topics.", i: PenTool },
                { t: "Email Marketing", d: "For student engagement.", i: Mail }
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
                      "Requirement Analysis – Understand your courses",
                      "Strategy Planning – Develop marketing plan",
                      "Design & Development – Create platform",
                      "SEO Optimization – Improve visibility",
                      "Marketing Campaigns – Promote courses",
                      "Performance Tracking – Monitor leads"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 bg-[#111] border border-white/5 rounded-2xl">
                         <CheckCircle2 size={20} className="text-primary shrink-0" />
                         <span className="text-gray-300 text-sm font-bold uppercase tracking-wide">{item}</span>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                 <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white text-center">Education Businesses We Serve</h2>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { t: "Schools & Colleges", i: School },
                      { t: "Coaching Institutes", i: BookOpen },
                      { t: "Online Course Providers", i: MonitorPlay },
                      { t: "Training Institutes", i: GraduationCap },
                      { t: "EdTech Startups", i: Rocket },
                      { t: "Skill Development", i: Zap }
                    ].map((item, i) => (
                       <div key={i} className="flex items-center gap-3 text-gray-300 text-[10px] font-black uppercase p-4 bg-white/5 rounded-2xl group hover:bg-primary/10 transition-colors">
                          <item.i size={20} className="text-secondary" />
                          <span>{item.t}</span>
                       </div>
                    ))}
                 </div>
                 <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4 text-xs italic uppercase">Each solution is customized based on the needs of the education industry.</p>
              </div>
           </div>
        </div>

        {/* --- SECTION 6: BENEFITS --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-24 text-center">
           <h2 className="text-2xl md:text-4xl font-bold uppercase mb-12 text-white">Benefits of Choosing SoftwareBazar</h2>
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {[
                "Experienced web developers and digital marketers",
                "Education-focused website and marketing strategies",
                "SEO-friendly and mobile-responsive designs",
                "Lead generation focused campaigns",
                "Affordable services for schools and coaching institutes",
                "Transparent reporting and performance tracking"
              ].map((text, i) => (
                <div key={i} className="p-6 bg-black border border-white/5 rounded-2xl flex gap-4 items-center">
                   <CheckCircle2 className="text-green-500 shrink-0" size={24} />
                   <p className="text-sm font-black uppercase text-gray-400">{text}</p>
                </div>
              ))}
           </div>
           <p className="mt-12 text-gray-300 text-lg font-bold italic uppercase tracking-wider">
              Our goal is to help educational institutions grow digitally and reach more students effectively.
           </p>
        </div>

        {/* --- FINAL CTA --- */}
        <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10 shadow-[0_0_50px_rgba(0,194,255,0.1)] mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Grow Your Educational Brand</h2>
          <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
             A professional digital presence is essential for educational success. With SoftwareBazar’s education website and marketing services, institutions can improve visibility, attract more students, and strengthen their online reputation.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
            Start My Project <ArrowRight size={20} />
          </Link>
        </div>

      </div>
    </>
  );
};

export default EducationServices;