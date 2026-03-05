import { useState } from "react";
import { motion } from "framer-motion";
import { Send, ArrowLeft, MapPin, Phone, Mail } from "lucide-react";
import { validateContactCardForm } from "../utils/formValidators";

const initialContactForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: ""
};

const Contact = () => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [formValues, setFormValues] = useState(initialContactForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <section id="contactus" className="py-24 bg-black relative flex flex-col items-center">
      
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Header Section - Added margin-bottom to prevent overlap */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 text-center mb-16 px-6"
      >
        <h2 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tighter">
          Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Touch</span>
        </h2>
        <p className="text-gray-400 mt-4 text-lg">Click the card below to switch between Info & Form</p>
      </motion.div>

      {/* 3D Flip Container - Fixed Height is CRITICAL here */}
      <div className="relative w-full max-w-4xl h-[600px] px-6" style={{ perspective: "2000px" }}>
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 60 }}
          style={{ transformStyle: "preserve-3d" }}
          className="w-full h-full relative"
        >
          {/* FRONT SIDE: Contact Info */}
          <div 
            className="absolute inset-0 bg-[#0a0a0a] border border-white/10 rounded-3xl flex flex-col items-center justify-center shadow-2xl overflow-hidden"
            style={{ backfaceVisibility: "hidden" }}
          >
            {/* Decorative Borders */}
            <div className="absolute top-0 left-0 w-24 h-24 border-t-4 border-l-4 border-primary/50 rounded-tl-3xl m-6 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-24 h-24 border-b-4 border-r-4 border-secondary/50 rounded-br-3xl m-6 pointer-events-none" />

            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-8 border border-white/10 shadow-[0_0_30px_rgba(0,194,255,0.2)]">
              <Mail className="w-8 h-8 text-primary" />
            </div>
            
            <h3 className="text-3xl font-bold text-white mb-8">Contact Information</h3>
            
            <div className="space-y-6 text-gray-300 text-lg">
              <div className="flex items-center justify-center gap-4">
                <div className="p-2 bg-white/5 rounded-lg"><MapPin className="w-5 h-5 text-secondary" /></div>
                <span>402, 4th Floor, H-47 Sector-63 RD, H Block, Noida-201309, Uttar Pradesh</span>
              </div>
              <div className="flex items-center justify-center gap-4">
                <div className="p-2 bg-white/5 rounded-lg"><Phone className="w-5 h-5 text-secondary" /></div>
                <span>+91-829-158-9861</span>
              </div>
              <div className="flex items-center justify-center gap-4">
                 <div className="p-2 bg-white/5 rounded-lg"><Mail className="w-5 h-5 text-secondary" /></div>
                <span>info@softwaresbazar.com</span>
              </div>
            </div>

            <motion.button
              onClick={() => setIsFlipped(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-10 px-8 py-3 bg-primary text-black font-bold uppercase tracking-widest rounded-full shadow-[0_0_20px_rgba(0,194,255,0.5)] hover:bg-white transition-all flex items-center gap-2"
            >
              Write Message <ArrowLeft className="rotate-180" size={18} />
            </motion.button>
          </div>

          {/* BACK SIDE: Contact Form */}
          <div 
            className="absolute inset-0 bg-[#0c0c0c] border border-primary/20 rounded-3xl p-8 md:p-12 flex flex-col justify-center shadow-2xl"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-bold text-white">Send a Message</h3>
              <button 
                onClick={() => setIsFlipped(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white flex items-center gap-2"
              >
                <ArrowLeft size={20} /> <span className="text-sm font-bold">BACK</span>
              </button>
            </div>

            <form
              className="space-y-4"
              onSubmit={async (event) => {
                event.preventDefault();
                setStatus(null);
                const validation = validateContactCardForm(formValues);
                if (!validation.isValid) {
                  setErrors(validation.errors);
                  return;
                }

                setErrors({});
                setLoading(true);
                try {
                  const response = await fetch("https://formsubmit.co/ajax/info@softwaresbazar.com", {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                      Accept: "application/json"
                    },
                    body: JSON.stringify({
                      ...formValues,
                      _subject: "Contact Card Message",
                      _template: "table",
                      _captcha: "false"
                    })
                  });

                  if (!response.ok) {
                    throw new Error("Failed to send message.");
                  }

                  setFormValues(initialContactForm);
                  setStatus("success");
                } catch (error) {
                  console.error(error);
                  setStatus("error");
                } finally {
                  setLoading(false);
                }
              }}
            >
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formValues.name}
                    onChange={(event) => setFormValues((prev) => ({ ...prev, name: event.target.value }))}
                    className={`w-full bg-white/5 border ${errors.name ? "border-red-500" : "border-white/10"} p-4 rounded-xl text-white focus:border-primary focus:bg-white/10 outline-none transition-all placeholder:text-gray-600`}
                  />
                  {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
                </div>
                <div className="space-y-1">
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={formValues.email}
                    onChange={(event) => setFormValues((prev) => ({ ...prev, email: event.target.value }))}
                    className={`w-full bg-white/5 border ${errors.email ? "border-red-500" : "border-white/10"} p-4 rounded-xl text-white focus:border-primary focus:bg-white/10 outline-none transition-all placeholder:text-gray-600`}
                  />
                  {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <input
                    type="text"
                    placeholder="Subject"
                    value={formValues.subject}
                    onChange={(event) => setFormValues((prev) => ({ ...prev, subject: event.target.value }))}
                    className={`w-full bg-white/5 border ${errors.subject ? "border-red-500" : "border-white/10"} p-4 rounded-xl text-white focus:border-primary focus:bg-white/10 outline-none transition-all placeholder:text-gray-600`}
                  />
                  {errors.subject && <p className="text-xs text-red-400">{errors.subject}</p>}
                </div>
                <div className="space-y-1">
                  <input
                    type="text"
                    placeholder="Phone"
                    value={formValues.phone}
                    onChange={(event) => setFormValues((prev) => ({ ...prev, phone: event.target.value }))}
                    className={`w-full bg-white/5 border ${errors.phone ? "border-red-500" : "border-white/10"} p-4 rounded-xl text-white focus:border-primary focus:bg-white/10 outline-none transition-all placeholder:text-gray-600`}
                  />
                  {errors.phone && <p className="text-xs text-red-400">{errors.phone}</p>}
                </div>
              </div>
                <div className="space-y-1">
                  <textarea
                    rows="4"
                    placeholder="How can we help?"
                    value={formValues.message}
                    onChange={(event) => setFormValues((prev) => ({ ...prev, message: event.target.value }))}
                    className={`w-full bg-white/5 border ${errors.message ? "border-red-500" : "border-white/10"} p-4 rounded-xl text-white focus:border-primary focus:bg-white/10 outline-none resize-none transition-all placeholder:text-gray-600`}
                  />
                  {errors.message && <p className="text-xs text-red-400">{errors.message}</p>}
                </div>
               
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-primary to-cyan-400 text-black font-bold uppercase tracking-wider rounded-xl shadow-lg hover:shadow-cyan-500/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={18} /> Send Message
                </motion.button>
                {status === "success" && (
                  <p className="text-xs text-green-400 uppercase tracking-wide mt-2">Message sent successfully.</p>
                )}
                {status === "error" && (
                  <p className="text-xs text-red-400 uppercase tracking-wide mt-2">Unable to send. Try again later.</p>
                )}
              </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
