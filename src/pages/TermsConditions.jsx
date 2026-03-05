import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Scale, FileText } from 'lucide-react';

const TermsConditions = () => {
  
  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sections = [
    {
      title: "1. Use of Services",
      content: "You may use our website and services only in compliance with these Terms, applicable laws, and any additional policies published on the site. You must be at least 18 years old (or of legal age in your jurisdiction) to use the services. You agree not to misuse, reverse-engineer, tamper with, or interfere with the site, its security, or other users’ experience."
    },
    {
      title: "2. Account & Registration",
      content: "If any portion of our services requires you to create an account or provide personal information, you agree to supply accurate, current, and complete information. You are responsible for maintaining confidentiality of your account credentials and for all activities conducted through your account."
    },
    {
      title: "3. Service Proposals & Contracts",
      content: "When you request a quote or proposal, Softwaresbazar will outline deliverables, timelines, revisions, and payment terms. These Terms & Conditions, along with the proposal or signed agreement, form the entire contract between you and Softwaresbazar. Any change requests beyond the agreed scope may incur additional charges."
    },
    {
      title: "4. Payment & Fees",
      content: "Payments are typically milestone-based or as defined in the signed proposal. You agree to timely payments per the schedule. Late payments may incur interest or suspension of work. For recurring or retainer services, you agree to the billing frequency and terms as specified."
    },
    {
      title: "5. Revisions & Change Requests",
      content: "Each phase (design, development, etc.) includes a number of revision rounds as agreed in your proposal. You must bundle your feedback in each phase. Major changes beyond the original scope or material changes may require separate quotations and additional fees."
    },
    {
      title: "6. Intellectual Property & Use Rights",
      content: "Softwaresbazar retains ownership over all pre-existing intellectual property (code libraries, frameworks, templates, etc.). Upon full payment, we grant you a non-exclusive, non-transferable license to use the deliverables for the intended purpose. You agree not to copy, modify, distribute, sublicense, or repurpose deliverables outside the terms of use without our consent."
    },
    {
      title: "7. Confidentiality & Privacy",
      content: "You agree to keep any confidential or proprietary information shared by Softwaresbazar secure. We also commit to protecting your personal data, in accordance with our Privacy Policy. Neither party may disclose the other's confidential information without prior consent, except as required by law."
    },
    {
      title: "8. Limitation of Liability",
      content: "To the fullest extent permitted by law, Softwaresbazar is not liable for indirect, incidental, consequential, or special damages (loss of profit, data, business interruption, etc.). Our total liability shall not exceed the fees you have paid to us under the relevant project."
    },
    {
      title: "9. Termination",
      content: "We reserve the right to terminate or suspend services or access immediately if you breach these Terms, use services unlawfully, or cause harm. You may terminate ongoing services by providing written notice, subject to any notice period or payment for work already delivered."
    },
    {
      title: "10. Changes to Terms",
      content: "We may revise these Terms from time to time. When changes are made, we will post the updated version on our site with a “last updated” date. Your continued use of the site or services after changes constitutes acceptance of the new Terms."
    },
    {
      title: "11. Governing Law & Dispute Resolution",
      content: "These Terms shall be governed by and construed in accordance with the laws of India (or whichever jurisdiction you choose). Disputes arising hereunder shall be resolved in courts or via alternative dispute mechanisms (arbitration, mediation) located in the agreed region."
    }
  ];

  return (
    // Main Container - Matches your theme's black background
    <div className="bg-black min-h-screen text-white font-['Montserrat']">
      
      {/* Inner Content Wrapper */}
      <div className="max-w-4xl mx-auto px-6 py-20">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16 border-b border-white/10 pb-10"
        >
          <div className="flex items-center gap-3 mb-6">
            <Scale className="text-cyan-400" size={32} />
            <h2 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-tight">
              Agreement Overview
            </h2>
          </div>
          
          <p className="text-gray-300 text-lg leading-relaxed">
            Welcome to <span className="text-cyan-400 font-bold">Softwaresbazar</span>. By accessing or using our website, services, or digital products, you agree to abide by these Terms & Conditions. Please read them carefully—if you do not accept these terms in full, you should not use our website or services.
          </p>
        </motion.div>

        {/* Terms List */}
        <div className="space-y-12">
          {sections.map((section, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="group"
            >
              <div className="flex flex-col md:flex-row gap-4 md:gap-8">
                
                {/* Number / Icon Column */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-[#111] border border-white/10 flex items-center justify-center text-cyan-400 font-bold shadow-[0_0_15px_rgba(0,194,255,0.1)] group-hover:border-cyan-500/50 group-hover:bg-cyan-500/10 transition-all duration-300">
                     {index + 1}
                  </div>
                </div>

                {/* Content Column */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {section.title.split('. ')[1]} {/* Removes the number from title string since we have the box */}
                  </h3>
                  <p className="text-gray-400 leading-relaxed text-sm md:text-base border-l-2 border-white/5 pl-4 group-hover:border-cyan-500/30 transition-colors">
                    {section.content}
                  </p>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Note */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 p-8 bg-[#111] rounded-2xl border border-white/10 text-center"
        >
          <ShieldCheck className="mx-auto text-green-500 mb-4" size={40} />
          <h4 className="text-xl font-bold text-white mb-2">Have Questions?</h4>
          <p className="text-gray-400 mb-6">
            If you have any questions about these Terms & Conditions or want clarification, feel free to contact us.
          </p>
          <a href="/contact" className="inline-block px-8 py-3 bg-cyan-500 text-black font-bold uppercase tracking-widest rounded-full hover:scale-105 transition-transform">
            Contact Support
          </a>
        </motion.div>

      </div>
    </div>
  );
};

export default TermsConditions;