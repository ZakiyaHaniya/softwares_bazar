import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin, ChevronRight } from "lucide-react";
import logo from '../assets/logo.png'; 

// Social Links Data
const socialLinks = [
  { 
    name: 'Facebook', 
    href: 'https://www.facebook.com/softwaresonlineservices', 
    icon: Facebook 
  },
  { 
    name: 'YouTube', 
    href: 'https://www.youtube.com/@softwaresbazar5059', 
    icon: Youtube 
  },
  { 
    name: 'Instagram', 
    href: 'https://www.instagram.com/softwaresbazar/?hl=en', 
    icon: Instagram 
  },
  { 
    name: 'LinkedIn', 
    href: 'https://www.linkedin.com/in/softwaresbazar', 
    icon: Linkedin 
  },
  { 
    name: 'Pinterest', 
    href: 'https://in.pinterest.com/softwaresbazar/', 
    icon: (props) => (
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
    )
  },
];

const Footer = () => {
  return (
    <footer className="relative z-50 bg-[#050505] border-t border-white/10 pt-20 pb-10 overflow-hidden font-['Montserrat']">
      
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: About */}
          <div className="space-y-6">
            <Link to="/" className="block w-40">
              <img src={logo} alt="SoftwaresBazar" className="w-full h-auto brightness-200" />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              We create digital experiences that transform brands. From web development to digital marketing, we are your partner in growth.
            </p>
            <div className="flex gap-4">
              {socialLinks.map(({ name, href, icon: Icon }) => {
                // Define brand-specific hover colors
                const hoverColors = {
                  'Facebook': 'hover:bg-blue-600 hover:text-white',
                  'YouTube': 'hover:bg-red-600 hover:text-white',
                  'Instagram': 'hover:bg-pink-600 hover:text-white',
                  'LinkedIn': 'hover:bg-blue-700 hover:text-white',
                  'Pinterest': 'hover:bg-red-700 hover:text-white'
                };
                
                return (
                  <a 
                    key={name} 
                    href={href} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label={`Visit our ${name} page`}
                    className={`w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 transition-all ${hoverColors[name]}`}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full" /> Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Portfolio", path: "/portfolio" },
                { name: "Contact Us", path: "/contact" },
                { name: "Blog", path: "/blog" }, // ADDED HERE
                { name: "Terms & Conditions", path: "/terms-and-conditions" }, 
                { name: "Privacy Policy", path: "/privacy-policy" },
              ].map((link, i) => (
                <li key={i}>
                  <Link to={link.path} className="text-gray-400 hover:text-primary text-sm flex items-center gap-2 transition-colors group">
                    <ChevronRight size={14} className="text-white/20 group-hover:text-primary transition-colors" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-secondary rounded-full" /> Services
            </h3>
            <ul className="space-y-3">
              {[
                { name: "Website Designing", path: "/website-designing" },
                { name: "Web Development", path: "/web-development" },
                { name: "Digital Marketing", path: "/digital-marketing" },
                { name: "E-Commerce", path: "/e-commerce" },
                { name: "SEO Optimization", path: "/seo" },
              ].map((link, i) => (
                <li key={i}>
                  <Link to={link.path} className="text-gray-400 hover:text-primary text-sm flex items-center gap-2 transition-colors group">
                    <ChevronRight size={14} className="text-white/20 group-hover:text-primary transition-colors" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full" /> Get In Touch
            </h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="block text-white font-bold text-sm">Location</span>
                  <span className="text-gray-400 text-sm">402, 4th Floor, H-47 Sector-63 RD, H Block, Noida-201309, Uttar Pradesh</span>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="block text-white font-bold text-sm">Email Us</span>
                  <a href="mailto:info@softwaresbazar.com" className="text-gray-400 text-sm hover:text-white">info@softwaresbazar.com</a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="block text-white font-bold text-sm">Call Us</span>
                  <a href="tel:+918291589861" className="text-gray-400 text-sm hover:text-white">+91-829-158-9861</a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} <span className="text-white font-bold">SoftwaresBazar</span>. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/terms-and-conditions" className="text-gray-500 hover:text-white text-sm transition-colors">
              Terms & Conditions
            </Link>
            <Link to="/privacy-policy" className="text-gray-500 hover:text-white text-sm transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
