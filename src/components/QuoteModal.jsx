import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Phone, Mail, MessageSquare, Send, MapPin, ArrowRight, ArrowLeft } from 'lucide-react';
import { useModal } from '../context/ModalContext';
import { validateLeadForm } from '../utils/formValidators';

const QuoteModal = () => {
  const { isModalOpen, closeModal } = useModal();
  const [isFlipped, setIsFlipped] = useState(false); // Controls the 3D Flip
  const initialFormState = { name: '', phone: '', email: '', message: '' };
  const [formValues, setFormValues] = useState(initialFormState);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [errors, setErrors] = useState({});
  const handleInputChange = (field) => (event) => {
    setFormValues((prev) => ({ ...prev, [field]: event.target.value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  // Reset flip state when modal closes
  const handleClose = () => {
    setIsFlipped(false);
    closeModal();
    setFormValues(initialFormState);
    setErrors({});
    setStatus(null);
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const validation = validateLeadForm(formValues);

    if (!validation.isValid) {
      setErrors(validation.errors);
      setLoading(false);
      return;
    }

    setErrors({});

    try {
      const formData = new FormData();
      Object.entries(formValues).forEach(([key, value]) => formData.append(key, value));
      formData.append('_subject', 'New Quote Request from Website');
      formData.append('_template', 'table');
      formData.append('_captcha', 'false');

      const response = await fetch('https://formsubmit.co/ajax/info@softwaresbazar.com', {
        method: 'POST',
        body: formData
      });

      if (response.ok) {
        setStatus('success');
        setLoading(false);
        setFormValues(initialFormState);
        setTimeout(() => {
          handleClose();
          setStatus(null);
        }, 2000);
      } else {
        setStatus('error');
        setLoading(false);
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isModalOpen && (
        <>
          {/* BACKDROP */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[9999]"
          />

          {/* 3D SCENE CONTAINER */}
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 pointer-events-none perspective-[1500px]">
            
            <motion.div
              initial={{ opacity: 0, rotateY: -90, scale: 0.8 }}
              animate={{ opacity: 1, rotateY: isFlipped ? 180 : 0, scale: 1 }}
              exit={{ opacity: 0, rotateY: -90, scale: 0.8 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
              className="pointer-events-auto relative w-full max-w-lg h-[600px]"
              style={{ transformStyle: "preserve-3d" }}
            >
              
              {/* --- FRONT SIDE: CONTACT INFO (Matches your Image) --- */}
              <div 
                className="absolute inset-0 bg-[#080808] rounded-3xl border border-white/5 shadow-2xl overflow-hidden flex flex-col items-center justify-center p-8"
                style={{ backfaceVisibility: "hidden" }}
              >
                {/* DECORATIVE CORNERS */}
                <div className="absolute top-6 left-6 w-16 h-16 border-t-4 border-l-4 border-cyan-500 rounded-tl-3xl" />
                <div className="absolute bottom-6 right-6 w-16 h-16 border-b-4 border-r-4 border-green-500 rounded-br-3xl" />

                {/* CLOSE BUTTON */}
                <button onClick={handleClose} className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors">
                  <X size={24} />
                </button>

                {/* ICON */}
                <div className="w-20 h-20 bg-[#0f0f0f] rounded-full flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(0,194,255,0.1)] border border-white/5">
                  <Mail className="text-cyan-400" size={32} />
                </div>

                <h2 className="text-3xl font-bold text-white mb-10 tracking-tight">Contact Information</h2>

                {/* INFO LIST */}
                <div className="space-y-6 w-full max-w-sm">
                  {/* Address */}
                  <div className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-green-500 group-hover:bg-green-500 group-hover:text-black transition-all">
                      <MapPin size={20} />
                    </div>
                    <span className="text-gray-300 text-sm">402, 4th Floor, H-47 Sector-63 RD, H Block, Noida-201309, Uttar Pradesh</span>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-green-500 group-hover:bg-green-500 group-hover:text-black transition-all">
                      <Phone size={20} />
                    </div>
                    <span className="text-gray-300 text-sm">+91-829-158-9861</span>
                  </div>

                  {/* Email */}
                  <div className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-green-500 group-hover:bg-green-500 group-hover:text-black transition-all">
                      <Mail size={20} />
                    </div>
                    <span className="text-gray-300 text-sm">info@softwaresbazar.com</span>
                  </div>
                </div>

                {/* FLIP BUTTON */}
                <button 
                  onClick={() => setIsFlipped(true)}
                  className="mt-12 px-8 py-3 bg-cyan-500 text-black font-bold uppercase tracking-widest rounded-full shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:scale-105 transition-transform flex items-center gap-2"
                >
                  Write Message <ArrowRight size={18} />
                </button>
              </div>

              {/* --- BACK SIDE: SEND MESSAGE FORM --- */}
              <div 
                className="absolute inset-0 bg-[#0a0a0a] rounded-3xl border border-white/10 shadow-2xl p-8 flex flex-col"
                style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              >
                 {/* HEADER */}
                 <div className="flex justify-between items-center mb-6">
                    <button 
                      onClick={() => setIsFlipped(false)}
                      className="text-gray-400 hover:text-cyan-400 flex items-center gap-1 text-sm font-bold uppercase tracking-wide transition-colors"
                    >
                      <ArrowLeft size={16} /> Back
                    </button>
                    <button onClick={handleClose} className="text-gray-500 hover:text-white">
                      <X size={24} />
                    </button>
                 </div>

                 <h2 className="text-3xl font-black text-white mb-6">Send Message</h2>

                  <form onSubmit={sendEmail} className="space-y-4 flex-grow flex flex-col justify-center">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Name</label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" size={16} />
                           <input
                             type="text"
                             name="user_name"
                             value={formValues.name}
                             onChange={handleInputChange("name")}
                             aria-invalid={!!errors.name}
                             placeholder="Enter your name"
                             className={`w-full bg-[#111] border ${errors.name ? "border-red-500" : "border-white/10"} rounded-lg py-2.5 pl-10 pr-3 text-white text-sm focus:border-cyan-500 focus:outline-none transition-colors`}
                           />
                        </div>
                        {errors.name && <p className="text-red-400 text-[10px] mt-1">{errors.name}</p>}
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Phone</label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" size={16} />
                          <input
                            type="tel"
                            name="user_phone"
                            value={formValues.phone}
                            onChange={handleInputChange("phone")}
                            aria-invalid={!!errors.phone}
                            placeholder="+91..."
                            className={`w-full bg-[#111] border ${errors.phone ? "border-red-500" : "border-white/10"} rounded-lg py-2.5 pl-10 pr-3 text-white text-sm focus:border-cyan-500 focus:outline-none transition-colors`}
                          />
                        </div>
                        {errors.phone && <p className="text-red-400 text-[10px] mt-1">{errors.phone}</p>}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" size={16} />
                        <input
                          type="email"
                          name="user_email"
                          value={formValues.email}
                          onChange={handleInputChange("email")}
                          aria-invalid={!!errors.email}
                          placeholder="Enter your email"
                          className={`w-full bg-[#111] border ${errors.email ? "border-red-500" : "border-white/10"} rounded-lg py-2.5 pl-10 pr-3 text-white text-sm focus:border-cyan-500 focus:outline-none transition-colors`}
                        />
                      </div>
                      {errors.email && <p className="text-red-400 text-[10px] mt-1">{errors.email}</p>}
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Message</label>
                      <div className="relative">
                        <MessageSquare className="absolute left-3 top-3 text-gray-600" size={16} />
                        <textarea
                          name="message"
                          value={formValues.message}
                          onChange={handleInputChange("message")}
                          aria-invalid={!!errors.message}
                          rows="4"
                          placeholder="Tell us about your project..."
                          className={`w-full bg-[#111] border ${errors.message ? "border-red-500" : "border-white/10"} rounded-lg py-2.5 pl-10 pr-3 text-white text-sm focus:border-cyan-500 focus:outline-none transition-colors resize-none`}
                        />
                      </div>
                      {errors.message && <p className="text-red-400 text-[10px] mt-1">{errors.message}</p>}
                    </div>

                    <button 
                      type="submit" 
                      disabled={loading || status === 'success'}
                      className={`w-full py-3.5 rounded-lg font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300 mt-2
                        ${status === 'success' 
                          ? 'bg-green-500 text-black' 
                          : 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]'
                        }
                      `}
                    >
                      {loading ? "Sending..." : status === 'success' ? "Message Sent!" : <>Send Message <Send size={16} /></>}
                    </button>
                    {status === 'error' && (
                      <p className="text-xs text-red-400 uppercase tracking-widest mt-1">Unable to send. Try again shortly.</p>
                    )}
                 </form>
              </div>

            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default QuoteModal;
