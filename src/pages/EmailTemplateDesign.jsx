import React, { useEffect } from "react";
import SEO from '../components/SEO'; 
import { motion } from "framer-motion";
// FIXED: Comprehensive icon list verified to prevent ReferenceErrors
import { 
  Mail, Send, Smartphone, Zap, CheckCircle2, 
  ArrowRight, Layout, MousePointer2, ShieldCheck, 
  Users, DollarSign, Layers, Globe, Edit
} from "lucide-react";
import { Link } from "react-router-dom";

const EmailTemplateDesign = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO 
        title="Professional Email Template Design Services | SoftwareBazar" 
        description="SoftwareBazar offers custom email template design services in Delhi NCR and Noida that help businesses increase open rates, click-through rates, and conversions." 
        url="email-template-design" 
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Poppins']">
        
        {/* --- MAIN CONTENT START --- */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-6 pb-24">
          
          {/* --- SECTION 1: HERO (Centered Heading) --- */}
          <div className="mb-24">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }} 
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-5xl lg:text-6xl font-black uppercase mb-8 leading-tight tracking-tight text-center"
            >
              Email Template <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Design Services</span>
            </motion.h1>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Column: Content */}
              <div className="text-left">
                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  Email is still one of the highest-ROI digital marketing channels—but only when it looks professional and works perfectly on every device. SoftwareBazar offers custom email template design services in Delhi NCR and Noida that help businesses increase open rates, click-through rates, and conversions.
                </p>

                <p className="text-gray-400 mb-8 leading-relaxed text-base md:text-lg">
                  We design responsive, brand-consistent, and inbox-friendly email templates that turn subscribers into customers.
                </p>

                <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-black transition-all text-sm font-bold uppercase tracking-widest">
                  Design My Emails <ArrowRight size={18} />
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
                      src="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop" 
                      alt="Responsive Email Template Design" 
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700 scale-100 group-hover:scale-105 transform" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md p-5 rounded-2xl border border-white/5">
                       <div className="flex items-center justify-between mb-3">
                          <div className="text-sm font-bold text-white uppercase flex items-center gap-2">
                            <Mail size={16} className="text-primary" /> Inbox Optimized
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
                            whileInView={{ width: "98%" }}
                            transition={{ duration: 1.5, delay: 0.5 }}
                            className="h-full bg-secondary rounded-full" 
                          />
                       </div>
                    </div>
                 </div>
                 <div className="absolute -inset-6 bg-primary/20 blur-3xl -z-10 rounded-full opacity-40 animate-pulse" />
              </motion.div>
            </div>
          </div>

          <div className="w-full h-px bg-white/10 mb-20" />

          {/* --- SECTION 2: TRUSTED COMPANY --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-10 text-white border-l-8 border-primary pl-6">
            Trusted Email Template Design Company in Noida
          </h2>
          <div className="space-y-8 text-gray-300 mb-20 text-lg leading-relaxed">
            <p>
              SoftwareBazar is a reliable email template design company in Noida, serving startups, SMEs, and enterprises across multiple industries. Our email templates are designed to display flawlessly across Gmail, Outlook, Yahoo, mobile apps, and desktop clients.
            </p>
            <div className="bg-[#111] p-8 rounded-2xl border border-white/10">
               <h3 className="text-xl font-bold text-white mb-4">Why Professional Design Matters</h3>
               <p className="text-gray-400 mb-6 text-base">
                  Poorly designed emails lead to low open rates, broken layouts on mobile, poor brand perception, and high unsubscribe rates.
               </p>
               <p className="text-primary font-bold italic">
                  With our email template design services in Delhi NCR, your emails become visually appealing, easy to read, and conversion-focused.
               </p>
            </div>
          </div>

          {/* --- SECTION 3: WHY CHOOSE US --- */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase mb-8 text-white text-center">
            Why Choose SoftwareBazar for Email Template Design?
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-4xl mx-auto text-base md:text-lg">
             We combine creative design + technical email compatibility + marketing strategy. Why businesses trust SoftwareBazar:
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              "Expert email template designers in Noida",
              "Fully responsive & mobile-friendly designs",
              "Brand-aligned visual identity",
              "Clean, lightweight HTML email code",
              "Compatibility with all major email clients",
              "Affordable email template design packages"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-4 p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-primary/30 transition-colors">
                <CheckCircle2 className="text-primary shrink-0" size={24} />
                <span className="text-base md:text-lg font-medium text-gray-200">{text}</span>
              </div>
            ))}
          </div>

          {/* --- SECTION 4: OUR SERVICES --- */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase mb-16 text-center text-primary">
            Our Email Template Design Services
          </h2>
          <div className="space-y-16 mb-24">
              <div className="group">
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Edit size={32} className="text-secondary" /> Custom Email Template Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">We create custom email templates aligned with your brand colors, typography, and messaging style.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Smartphone size={32} className="text-primary" /> Responsive Email Template Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed">Our templates adapt seamlessly to mobile, tablet, and desktop screens, ensuring perfect readability everywhere.</p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Send size={32} className="text-secondary" /> Marketing & Promotional Email Templates
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed mb-4">High-impact templates for:</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 pl-12">
                   {["Newsletters", "Promotional campaigns", "Product launches", "Seasonal offers"].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                         <div className="w-1.5 h-1.5 bg-primary rounded-full" /> {item}
                      </div>
                   ))}
                </div>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white uppercase mb-4 flex items-center gap-4">
                  <Layout size={32} className="text-primary" /> Transactional Email Template Design
                </h3>
                <p className="text-lg text-gray-400 pl-12 leading-relaxed mb-4">Professionally designed templates for:</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 pl-12">
                   {["Order confirmations", "Account notifications", "Password reset emails", "Invoices & receipts"].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                         <div className="w-1.5 h-1.5 bg-secondary rounded-full" /> {item}
                      </div>
                   ))}
                </div>
              </div>
          </div>

          {/* --- SECTION 5: PERFORMANCE & COMPATIBILITY --- */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
             <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Email Templates Optimized for Performance</h2>
                <p className="text-gray-300 mb-8 text-lg">Our email template design services in Noida focus on:</p>
                <div className="space-y-4">
                   {[
                     "Fast loading email layouts", "Clear CTA placement", 
                     "Proper image-text balance", "Spam-friendly structure", 
                     "High deliverability support"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Zap size={20} className="text-primary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
             </div>

             <div className="bg-[#111] p-10 rounded-3xl border border-white/10">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 text-white">Compatible with All Platforms</h2>
                <p className="text-gray-300 mb-8 text-lg">Our email templates work smoothly with:</p>
                <div className="grid grid-cols-2 gap-4">
                   {[
                     "Mailchimp", "Sendinblue", "HubSpot", 
                     "Zoho Mail", "Amazon SES", "Custom CRM"
                   ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                         <Layers size={20} className="text-secondary" />
                         <span className="text-gray-300 text-base">{text}</span>
                      </div>
                   ))}
                </div>
                <p className="mt-8 text-white font-bold border-l-4 border-secondary pl-4">We design templates that scale with your marketing needs.</p>
             </div>
          </div>

          {/* --- SECTION 6: WHY CUSTOM --- */}
          <div className="bg-[#111] p-10 rounded-3xl border border-white/10 mb-24">
            <h2 className="text-2xl md:text-4xl font-bold uppercase mb-6 text-white text-center">Why Choose Email Templates Over Generic Designs?</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
               {[
                  { t: "Better brand recognition", i: ShieldCheck },
                  { t: "Higher engagement & CTR", i: MousePointer2 },
                  { t: "Consistent design across campaigns", i: Layout },
                  { t: "Improved email marketing ROI", i: DollarSign }
               ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-3 p-6 bg-black/40 rounded-2xl border border-white/5 text-center">
                     <item.i className="text-primary" size={32} />
                     <p className="text-xs font-bold uppercase tracking-widest text-gray-400">{item.t}</p>
                  </div>
               ))}
            </div>
            <p className="mt-12 text-center text-gray-300 text-lg italic">
               "With SoftwareBazar’s email template design services in Noida, your emails stand out in crowded inboxes."
            </p>
          </div>

          {/* --- FINAL CTA --- */}
          <div className="bg-gradient-to-br from-gray-900 to-black p-12 md:p-16 rounded-[3rem] text-center border border-white/10">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-white">Get Your Professional Email Templates</h2>
            <p className="text-gray-400 mb-10 text-lg max-w-3xl mx-auto leading-relaxed">
              SoftwareBazar is a leading email template design company in Delhi NCR. We create responsive, high-converting templates for startups, SMEs, and enterprises.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all shadow-[0_0_40px_rgba(0,194,255,0.3)] text-sm md:text-base">
              Start Designing <ArrowRight size={20} />
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default EmailTemplateDesign;