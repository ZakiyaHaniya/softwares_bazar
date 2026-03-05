import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lock, Eye, Database, Share2, Cookie, Shield, UserCheck, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sections = [
    {
      icon: Eye,
      title: "Information We Collect",
      content: [
        "Personal Identifiers & Contact Data: Name, email address, phone number, postal address, and any information you provide when requesting quotes or support.",
        "Transactional Data: Details about your use of services, orders, payments, billing information, and communications with us.",
        "Technical & Usage Data: IP address, browser type, device identifiers, operating system, pages visited, time spent, referral URLs, and other usage analytics.",
        "Optional Data: Any additional details you may choose to submit (e.g. business profile, project requirements, preferences, feedback)."
      ]
    },
    {
      icon: Database,
      title: "How We Use Your Information",
      content: [
        "Provide, maintain, and improve our services, including lead generation, marketing, website design, and app development.",
        "Process your requests for quotes, proposals, services, and support.",
        "Communicate with you: send confirmations, updates, billing notices, newsletters (if subscribed), responses to inquiries, and service announcements.",
        "Analyze usage, trends, and customer behavior in order to optimize our website, marketing, and service offerings.",
        "Ensure security, detect fraud, protect rights, and enforce our terms.",
        "Comply with legal obligations or resolve disputes."
      ]
    },
    {
      icon: Share2,
      title: "Data Sharing & Disclosure",
      content: [
        "Service providers & partners: trusted third parties who assist with hosting, analytics, email, payment, marketing, or technical services, under confidentiality agreements.",
        "Legal or regulatory authorities: when required by law, by a court order, or to protect our rights, users, or others.",
        "Business transfers: in case of merger, acquisition, change of ownership or sale of assets, your data may be transferred (subject to obligations to protect it).",
        "We do not sell your personal information to third parties for their marketing purposes."
      ]
    },
    {
      icon: Shield,
      title: "Data Retention & Security",
      content: [
        "We retain your personal data only as long as necessary to fulfill the purposes set out in this policy, comply with legal obligations, resolve disputes, and enforce agreements.",
        "To protect your data, we implement appropriate technical and organizational security measures, such as encryption, secure access, firewalls, backups, and limiting data access to authorized personnel."
      ]
    },
    {
      icon: Cookie,
      title: "Cookies & Tracking Technologies",
      content: [
        "Our website may use cookies, web beacons, or similar technologies to gather usage data, tailor user experience, analyze trends, and serve relevant content or ads. You may be able to disable or control cookies through your browser settings, though that may limit certain functionality on the site."
      ]
    },
    {
      icon: UserCheck,
      title: "Your Rights & Choices",
      content: [
        "Depending on your jurisdiction and applicable laws, you may have the right to access, correct, update, or delete your personal information.",
        "Withdraw consent (e.g. for newsletters, marketing communications) at any time.",
        "Object to processing or request restrictions.",
        "Receive your data in a structured, portable format.",
        "Lodge a complaint with the relevant data protection authority."
      ]
    }
  ];

  return (
    <div className="bg-black min-h-screen text-white font-['Montserrat']">
      
      <div className="max-w-4xl mx-auto px-6 py-20">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16 border-b border-white/10 pb-10"
        >
          <div className="flex items-center gap-3 mb-6">
            <Lock className="text-cyan-400" size={32} />
            <h2 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-tight">
              Privacy Policy
            </h2>
          </div>
          <p className="text-gray-300 text-lg leading-relaxed">
            Welcome to the <span className="text-cyan-400 font-bold">Softwaresbazar Privacy Policy</span>. We value your trust and are committed to protecting your personal data. This policy explains how we collect, use, disclose, and safeguard the information you provide when you visit or use our website and services.
          </p>
        </motion.div>

        {/* Sections */}
        <div className="space-y-12">
          {sections.map((section, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="bg-[#111] p-8 rounded-2xl border border-white/10 hover:border-cyan-500/30 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <section.icon className="text-cyan-400" size={24} />
                <h3 className="text-xl font-bold text-white uppercase tracking-wide">
                  {section.title}
                </h3>
              </div>
              
              <ul className="space-y-3">
                {section.content.map((line, i) => (
                  <li key={i} className="text-gray-400 leading-relaxed text-sm md:text-base flex gap-3">
                    <span className="text-cyan-500 mt-1.5">•</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Additional Text Sections */}
          <motion.div 
             initial={{ opacity: 0 }} 
             whileInView={{ opacity: 1 }} 
             className="text-gray-400 space-y-6 pt-8"
          >
            <div>
              <h4 className="text-white font-bold mb-2">Legal Bases for Processing</h4>
              <p>Depending on jurisdiction, we rely on your consent, performance of a contract, compliance with legal obligations, or legitimate interests.</p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-2">Children & Minors</h4>
              <p>Our services are intended for users aged 18+. We do not knowingly collect data from minors. Contact us if you believe we have done so in error.</p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-2">Changes to This Policy</h4>
              <p>We may update this policy periodically. We will post the revised version on this page with a new "Last updated" date.</p>
            </div>
          </motion.div>
        </div>

        {/* Footer Note / Cross Link */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 p-8 bg-[#0a0a0a] rounded-2xl border border-white/10 text-center"
        >
          <FileText className="mx-auto text-green-500 mb-4" size={40} />
          <h4 className="text-xl font-bold text-white mb-2">Related Information</h4>
          <p className="text-gray-400 mb-6">
            For information regarding the terms of use of our website and services, please refer to our Terms & Conditions.
          </p>
          <Link to="/terms-and-conditions" className="inline-block px-8 py-3 bg-transparent border border-cyan-500 text-cyan-400 font-bold uppercase tracking-widest rounded-full hover:bg-cyan-500 hover:text-black transition-all">
            View Terms & Conditions
          </Link>
        </motion.div>

      </div>
    </div>
  );
};

export default PrivacyPolicy;