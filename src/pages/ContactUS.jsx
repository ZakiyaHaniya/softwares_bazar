import React, { useEffect, useState } from "react";
import SEO from '../components/SEO';
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { 
  MapPin, Phone, Mail, Send, User, MessageSquare, 
  Facebook, Twitter, Instagram, CheckCircle, Loader2 
} from "lucide-react";
import { validateLeadForm } from "../utils/formValidators";

// --- ANIMATION VARIANTS ---
const containerStagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const cardVariant = {
  hidden: { y: 50, opacity: 0, rotateX: -10 },
  visible: { 
    y: 0, 
    opacity: 1, 
    rotateX: 0,
    transition: { type: "spring", stiffness: 100, damping: 20 }
  }
};

const socialFloat = {
  animate: {
    y: [0, -10, 0],
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" }
  }
};

// --- CUSTOM COMPONENTS ---

const PinterestIcon = (props) => (
  <svg 
    {...props} 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M12 0a12 12 0 0 0-4.37 23.17c-.07-.63-.13-1.6.03-2.3.14-.6.92-3.86.92-3.86s-.24-.48-.24-1.18c0-1.1.64-1.92 1.44-1.92.68 0 1 .5 1 1.12 0 .68-.43 1.7-.66 2.64-.19.8.4 1.45 1.18 1.45 1.42 0 2.5-1.5 2.5-3.64 0-1.9-1.37-3.23-3.32-3.23-2.42 0-3.84 1.82-3.84 3.7 0 .73.28 1.5.63 1.92.07.08.08.15.06.24l-.24 1-.08.3c-.46-.1-2.12-.88-2.12-3.5 0-2.55 1.86-4.9 5.35-4.9 2.8 0 4.98 2 4.98 4.66 0 2.78-1.76 5.02-4.2 5.02-.82 0-1.6-.43-1.86-.93l-.5 1.9c-.18.7-.67 1.58-1 2.12A11.95 11.95 0 0 0 12 24c6.63 0 12-5.37 12-12S18.63 0 12 0z" fill="currentColor" stroke="none" />
  </svg>
);

// --- UNIQUE SUCCESS POPUP COMPONENT ---
const SuccessPopup = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-xl p-4"
  >
    <motion.div
      initial={{ scale: 0.5, opacity: 0, rotateX: 90 }}
      animate={{ scale: 1, opacity: 1, rotateX: 0 }}
      exit={{ scale: 0.5, opacity: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className="bg-[#111] border border-primary/50 p-10 rounded-3xl relative shadow-[0_0_100px_rgba(0,194,255,0.2)] text-center max-w-sm w-full"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-black border-4 border-primary rounded-full flex items-center justify-center shadow-[0_0_30px_#00c2ff]">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
        >
          <CheckCircle className="text-primary" size={48} />
        </motion.div>
      </div>
      
      <h3 className="text-3xl font-black text-white mt-10 mb-2 tracking-wide uppercase">
        Message <span className="text-primary">Sent!</span>
      </h3>
      <p className="text-gray-400 text-sm mb-6 leading-relaxed">
        We have received your details successfully.
      </p>

      {/* Progress Bar for Refresh */}
      <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 5, ease: "linear" }}
          className="h-full bg-primary"
        />
      </div>
      <p className="text-xs text-gray-500 mt-2 uppercase tracking-widest">
        Refreshing page...
      </p>
    </motion.div>
  </motion.div>
);

const ContactUS = () => {
  const { scrollY } = useScroll();
  const yMap = useTransform(scrollY, [0, 500], [0, -50]);
  
  // --- FORM STATES ---
  const initialFormState = { name: "", phone: "", email: "", message: "" };
  const [formValues, setFormValues] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // --- SEND EMAIL FUNCTION ---
  const handleInputChange = (field) => (event) => {
    setFormValues((prev) => ({ ...prev, [field]: event.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);
    setShowSuccess(false);

    const { isValid, errors: validationErrors } = validateLeadForm(formValues);

    if (!isValid) {
      setErrors(validationErrors);
      setLoading(false);
      return;
    }

    try {
      const payload = {
        ...formValues,
        _subject: "New Lead from SoftwaresBazar Website",
        _template: "table",
        _captcha: "false"
      };

      const response = await fetch("https://formsubmit.co/ajax/info@softwaresbazar.com", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setLoading(false);
        setErrors({});
        setFormValues(initialFormState);
        setShowSuccess(true);

        setTimeout(() => {
          window.location.reload();
        }, 5000);
      } else {
        setLoading(false);
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.log("Error", error);
      setLoading(false);
      alert("Failed to send message. Please try again.");
    }
  };

  // --- SCHEMA FOR CONTACT PAGE ---
  const mapLocations = [
    {
      title: "Corporate Office",
      subtitle: "Noida, Uttar Pradesh",
      address: "402, 4th Floor, H-47, Sector 63 Rd, D Block, Sector 63, Noida – Hazratpur Wajidpur, Uttar Pradesh 201309",
      link: "https://www.google.com/maps/place/IHO+Digital/@28.6212149,77.379047,17z/data=!3m1!4b1!4m6!3m5!1s0x390ce55e241dba37:0x24ddab4cb36558bc!8m2!3d28.6212102!4d77.3816219!16s%2Fg%2F11mzcmb8v5?hl=en&entry=ttu"
    },
    {
      title: "India Office",
      subtitle: "New Delhi, Delhi",
      address: "1st Floor Office No 105, 159/2, Near Evergreen Sweet, Near Metro Station Sukhdev Vihar, Sarai Julaina, Okhla, New Delhi, Delhi 110025",
      link: "https://www.google.com/maps/place/Softwares+Bazar+Website+Development+And+Digital+Marketing/@28.5598013,77.2751919,17z/data=!4m10!1m2!2m1!1s159%2F2,+1st+Floor+Office+No+105,+Sarai+Julaina+Near+Evergreen+Sweet!3m6!1s0x390ce370aec7f9cd:0xd2956c09a5b8fd41!8m2!3d28.5598509!4d77.275176!15sCkIxNTkvMiwgMXN0IEZsb29yIE9mZmljZSBObyAxMDUsIFNhcmFpIEp1bGxlbmEgTmVhciBFdmVyZ3JlZW4gU3dlZXRaQiJAMTU5IDIgMXN0IGZsb29yIG9mZmljZSBubyAxMDUgc2FyYWkganVsbGVuYSBuZWFyIGV2ZXJncmVlbiBzd2VldJIBEHNvZnR3YXJlX2NvbXBhbnngAQA!16s%2Fg%2F11r_q0xrc2?entry=ttu&g_ep=EgoyMDI2MDIyMi4wIKXMDSoASAFQAw%3D%3D"
    }
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Softwares Bazar",
    "description": "Contact Softwares Bazar — reach out for service inquiries, support or quotes in software, web design & digital marketing.",
    "url": "https://softwaresbazar.com/contact-us/",
    "image": "https://softwaresbazar.com/src/assets/logo.png",
    "author": "Softwares Bazar Team",
    "organization": "Softwares Bazar"
  };

  return (
    <>
      <SEO 
        title="Contact Softwares Bazar – Get in Touch Today"
        description="Reach out to Softwares Bazar for software services, web solutions or support. Friendly team ready to help — contact us easily today."
        url="contact-us"
        schema={schema}
      />

      <div className="relative min-h-screen bg-black text-white pt-20 pb-12 overflow-hidden">
        
        {/* --- BACKGROUND EFFECTS --- */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px]" />
          <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[150px]" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          
          {/* 1. HEADER */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="inline-block px-4 py-1 mb-4 border border-primary/50 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase">
              24/7 Support
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">Touch</span>
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Ready to start your next project? We are here to help you grow. Reach out to us via phone, email, or visit our offices.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            
            {/* 2. CONTACT INFO (Left Side) */}
            <motion.div 
              variants={containerStagger}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              {/* Corporate Office Card */}
              <motion.div variants={cardVariant} className="group relative bg-[#111] border border-white/10 p-8 rounded-2xl hover:border-primary/50 transition-colors">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                <div className="flex items-start gap-4 relative z-10">
                  <div className="w-12 h-12 bg-black border border-white/20 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Corporate Office</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      402, 4th Floor, H-47, Sector 63 Rd,<br />
                      D Block, Sector 63, Noida,<br />
                      Hazratpur Wajidpur, Uttar Pradesh 201309
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* India Office Card */}
              <motion.div variants={cardVariant} className="group relative bg-[#111] border border-white/10 p-8 rounded-2xl hover:border-blue-500/50 transition-colors">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                <div className="flex items-start gap-4 relative z-10">
                  <div className="w-12 h-12 bg-black border border-white/20 rounded-xl flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">India Office</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      159/2, 1st Floor Office No 105,<br />
                      Sarai Julaina Near Evergreen Sweet,<br />
                      New Delhi 110025
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Contact Details */}
              <div className="grid sm:grid-cols-2 gap-6">
                <motion.div variants={cardVariant} className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase font-bold">Call Us</div>
                    <a href="tel:+918291589861" className="text-white font-bold hover:text-green-500 transition-colors">+91-829-158-9861</a>
                  </div>
                </motion.div>

                <motion.div variants={cardVariant} className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-orange-500/10 text-orange-500 flex items-center justify-center">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase font-bold">Email Us</div>
                    <a href="mailto:info@softwaresbazar.com" className="text-white font-bold hover:text-orange-500 transition-colors">info@softwaresbazar.com</a>
                  </div>
                </motion.div>
              </div>

              {/* Social Media */}
              <motion.div variants={cardVariant} className="pt-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  Connect on Social Media <span className="w-12 h-[1px] bg-white/20" />
                </h3>
                <div className="flex gap-4">
                  {[
                    { icon: Facebook, link: "https://www.facebook.com/softwaresonlineservices", name: "Facebook", hoverColor: "hover:bg-blue-600 hover:text-white" },
                    { icon: PinterestIcon, link: "https://in.pinterest.com/softwaresbazar/", name: "Pinterest", hoverColor: "hover:bg-red-700 hover:text-white" },
                    { icon: Instagram, link: "https://www.instagram.com/softwaresbazar/?hl=en", name: "Instagram", hoverColor: "hover:bg-pink-600 hover:text-white" }
                  ].map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit our ${social.name} page`}
                      variants={socialFloat}
                      animate="animate"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 transition-all ${social.hoverColor}`}
                    >
                      <social.icon size={18} />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* 3. FUNCTIONAL CONTACT FORM (Right Side) */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-[#111] border border-white/10 p-8 md:p-10 rounded-3xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-bl-full blur-2xl pointer-events-none" />
              
              <h3 className="text-2xl font-bold mb-6">Send Message</h3>
              
              <form onSubmit={sendEmail} className="space-y-6">
               <div className="grid md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                   <label className="text-xs font-bold text-gray-500 uppercase ml-1">Name</label>
                   <div className="relative">
                     <User className="absolute left-4 top-3.5 text-gray-500" size={18} />
                     <input
                       name="name"
                       value={formValues.name}
                       onChange={handleInputChange("name")}
                       aria-invalid={!!errors.name}
                       placeholder="Enter your name"
                       className={`w-full bg-black border ${errors.name ? "border-red-500" : "border-white/10"} rounded-xl py-3 pl-12 pr-4 text-white focus:border-primary focus:bg-white/10 outline-none transition-all placeholder:text-gray-600`}
                     />
                   </div>
                   {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                 </div>
                 <div className="space-y-2">
                   <label className="text-xs font-bold text-gray-500 uppercase ml-1">Phone</label>
                   <div className="relative">
                     <Phone className="absolute left-4 top-3.5 text-gray-500" size={18} />
                     <input
                       name="phone"
                       value={formValues.phone}
                       onChange={handleInputChange("phone")}
                       aria-invalid={!!errors.phone}
                       placeholder="+91..."
                       className={`w-full bg-black border ${errors.phone ? "border-red-500" : "border-white/10"} rounded-xl py-3 pl-12 pr-4 text-white focus:border-primary focus:bg-white/10 outline-none transition-all placeholder:text-gray-600`}
                     />
                   </div>
                   {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                 </div>
               </div>
               
               <div className="space-y-2">
                 <label className="text-xs font-bold text-gray-500 uppercase ml-1">Email</label>
                 <div className="relative">
                   <Mail className="absolute left-4 top-3.5 text-gray-500" size={18} />
                   <input
                     name="email"
                     value={formValues.email}
                     onChange={handleInputChange("email")}
                     aria-invalid={!!errors.email}
                     placeholder="Enter your email"
                     className={`w-full bg-black border ${errors.email ? "border-red-500" : "border-white/10"} rounded-xl py-3 pl-12 pr-4 text-white focus:border-primary focus:bg-white/10 outline-none transition-all placeholder:text-gray-600`}
                   />
                 </div>
                 {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
               </div>

               <div className="space-y-2">
                 <label className="text-xs font-bold text-gray-500 uppercase ml-1">Message</label>
                 <div className="relative">
                   <MessageSquare className="absolute left-4 top-3.5 text-gray-500" size={18} />
                   <textarea
                     name="message"
                     value={formValues.message}
                     onChange={handleInputChange("message")}
                     aria-invalid={!!errors.message}
                     rows="4"
                     placeholder="Tell us about your project..."
                     className={`w-full bg-black border ${errors.message ? "border-red-500" : "border-white/10"} rounded-xl py-3 pl-12 pr-4 text-white focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all resize-none`}
                   />
                 </div>
                 {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
               </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                disabled={loading}
                className="w-full bg-gradient-to-r from-primary to-blue-600 text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 uppercase tracking-widest hover:shadow-[0_0_20px_rgba(0,194,255,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                  {loading ? (
                    <><Loader2 className="animate-spin" size={20} /> Sending...</>
                  ) : (
                    <><Send size={18} /> Send Message</>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>

          {/* 4. GOOGLE MAP SECTION */}
          <motion.div 
            style={{ y: yMap }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-black/50 to-transparent pointer-events-none mix-blend-overlay z-10" />
            <iframe 
              title="SoftwaresBazar Corporate Office - Sector 63, Noida"
              src="https://www.google.com/maps?q=28.6212149,77.379047&z=18&output=embed"
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(90%)", transform: "scale(1.01)" }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <div className="absolute bottom-6 left-6 right-6 md:left-auto md:right-12 bg-black/70 border border-white/20 backdrop-blur-xl rounded-3xl px-6 py-5 shadow-[0_10px_35px_rgba(0,0,0,0.6)] text-gray-100 grid gap-4 md:grid-cols-1 md:w-96">
              {mapLocations.map((loc) => (
                <div key={loc.title} className="space-y-1">
                  <p className="text-[10px] uppercase tracking-[0.4em] text-primary font-semibold">{loc.title}</p>
                  <p className="text-sm font-black text-white leading-tight">{loc.address}</p>
                  <a
                    href={loc.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-primary hover:text-blue-300 transition-colors underline"
                  >
                    View on Google Maps
                  </a>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>

      {/* --- RENDER SUCCESS POPUP --- */}
      <AnimatePresence>
        {showSuccess && <SuccessPopup />}
      </AnimatePresence>
    </>
  );
};

export default ContactUS;
