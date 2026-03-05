import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useModal } from '../context/ModalContext'; // <--- 1. IMPORT CONTEXT
import logo from '../assets/logo.png'; 

// --- DATA: WEB SERVICES LIST (Mega Menu) ---
const influencerMarketingMegaItem = {
  name: "Influencer Marketing",
  path: "/influencer-marketing",
  tagline: "Partner with trusted creators to reach engaged communities authentically.",
  badge: "Featured"
};

const webServicesList = [
  // Column 1
  { name: "Website Designing", path: "/website-designing" },
  { name: "Graphic Designing", path: "/graphic-designing" },
  { name: "Startup Website Design", path: "/startup-website-design" },
  { name: "Static Website Design", path: "/static-website-design" },
  { name: "Dynamic Website Design", path: "/dynamic-website-design" },
  { name: "Website Redesigning", path: "/website-redesigning" },
  { name: "CMS Development", path: "/cms-development" },
  { name: "CRM Development", path: "/crm-development" },
  
  // Column 2
  { name: "Mobile Application", path: "/mobile-application" },
  { name: "Responsive Website Design", path: "/responsive-website-design" },
  { name: "Mobile Friendly Website", path: "/mobile-friendly-website" },
  { name: "PsD to HTML Design", path: "/psd-to-html" },
  { name: "Landing Page Design", path: "/landing-page-design" },
  { name: "Email Template Design", path: "/email-template-design" },
  { name: "Custom Website Development", path: "/custom-website-development" },

  // Column 3
  { name: "Multi Vendor Website", path: "/multi-vendor-website" },
  { name: "Business Profile Design", path: "/business-profile-design" },
  { name: "Informative Website Design", path: "/informative-website-design" },
  { name: "Portfolio Website Design", path: "/portfolio-website-design" },
  { name: "Website Maintenance", path: "/website-maintenance" },
  { name: "Performance Optimization", path: "/performance-optimization" },
  { name: "Security Audits", path: "/security-audits" },
  { name: "SEO Services", path: "/seo-services" },

  // Column 4
  { name: "Custom CMS Development", path: "/custom-cms-development" },
  { name: "API Integration", path: "/api-integration" },
  { name: "QuickCart Development", path: "/quickcart-development" },
  { name: "E-commerce Development", path: "/e-commerce" },
  { name: "ERP Development", path: "/erp-development" },
  { name: "Web Development", path: "/web-development" },
  { name: "UI/UX Design", path: "/ui-ux-design" }
];

// --- DATA: DIGITAL MARKETING LIST (Mega Menu) ---
const digitalMarketingList = [
  // Column 1
  { name: "Search Engine Optimization (SEO)", path: "/seo" },
  { name: "Local SEO", path: "/local-seo" },
  { name: "SEO Audits", path: "/seo-audits" },
  { name: "Google Analytics Setup", path: "/google-analytics" },
  { name: "Lead Generation", path: "/lead-generation" },

  // Column 2
  { name: "Technical SEO", path: "/technical-seo" },
  { name: "SMO", path: "/smo" },
  { name: "Pay Per Click (PPC)", path: "/ppc" },
  { name: "Google Ads Management", path: "/google-ads" },
  { name: "Facebook Ads", path: "/facebook-ads" },
  { name: "LinkedIn Marketing", path: "/linkedin-marketing" },
  { name: "YouTube Advertising", path: "/youtube-advertising" },

  // Column 3
  { name: "Social Media Management", path: "/social-media-management" },
  { name: "Remarketing Campaigns", path: "/remarketing" },
  { name: "Display Advertising", path: "/display-advertising" },
  { name: "Affiliate Marketing", path: "/affiliate-marketing" },
  { name: "Content Marketing", path: "/content-marketing" },
  { name: "Blog Writing", path: "/blog-writing" },
  { name: "Email Marketing", path: "/email-marketing" },
  { name: "Newsletter Campaigns", path: "/newsletter-campaigns" },

  // Column 4
  { name: "Video Marketing", path: "/video-marketing" },
  { name: "Press Release", path: "/press-release" },
  { name: "Podcast Marketing", path: "/podcast-marketing" },
  { name: "Webinar Marketing", path: "/webinar-marketing" },
  { name: "SMS Marketing", path: "/sms-marketing" },
  { name: "WhatsApp Marketing", path: "/whatsapp-marketing" },
  { name: "Chatbot Services", path: "/chatbot-services" }
];

// --- DATA: INDUSTRIES LIST (Mega Menu) ---
const industriesList = [
  // Column 1
  { name: "Education", path: "/industries/education" },
  { name: "Healthcare", path: "/industries/healthcare" },
  { name: "Technology", path: "/industries/technology" },
  { name: "E-commerce", path: "/industries/e-commerce" },
  
  // Column 2
  { name: "Human Resources", path: "/industries/human-resources" },
  { name: "Food & Beverage", path: "/industries/food-and-beverage" },
  { name: "Automotive", path: "/industries/automotive" },
  { name: "Travel & Tourism", path: "/industries/travel-and-tourism" },

  // Column 3
  { name: "Photography", path: "/industries/photography" },
  { name: "Real Estate", path: "/industries/real-estate" },
  { name: "Logistics", path: "/industries/logistics" },
  { name: "Publishing", path: "/industries/publishing" },

  // Column 4
  { name: "Entertainment", path: "/industries/entertainment" },
  { name: "Beauty & Personal Care", path: "/industries/beauty-and-personal-care" },
  { name: "Manufacturing", path: "/industries/manufacturing" }
];

const navConfig = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Web Services", path: "#", dropdown: webServicesList, type: "mega" }, 
  { name: "Digital Marketing", path: "#", dropdown: digitalMarketingList, type: "mega" },
  { name: "Industries", path: "#", dropdown: industriesList, type: "mega" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Contact Us", path: "/contact" }, 
];

// --- 3D PARTICLE ---
const LogoParticle = ({ color }) => {
  const startX = Math.random() * 140 - 70;
  const startY = Math.random() * 80 - 40;
  const z = Math.random() * 100 - 50;
  const size = Math.random() * 40 + 20;

  return (
    <motion.div
      className={`absolute w-1.5 h-1.5 hidden md:block ${color === 'green' ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-cyan-400 shadow-[0_0_10px_#22d3ee]'}`}
      initial={{ opacity: 0, scale: 0, x: startX, y: startY, z: z }}
      animate={{ 
        opacity: [0, 1, 1, 1, 0],
        scale: [0, 1.5, 1.5, 1.5, 0],
        x: [startX, startX + size, startX + size, startX, startX],
        y: [startY, startY, startY + size, startY + size, startY],
        z: z
      }}
      transition={{
        duration: Math.random() * 5 + 10,
        repeat: Infinity,
        ease: "linear",
        times: [0, 0.25, 0.5, 0.75, 1],
        delay: Math.random() * 5
      }}
    />
  );
};

// --- DROPDOWN COMPONENT ---
const Dropdown = ({ items, type, closeDropdown }) => {
  const isMega = type === "mega";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.2 }}
      className={`z-40 border-t-2 border-primary border-b border-white/10 shadow-2xl bg-[#0a0a0a]
        ${isMega 
          ? "fixed top-[80px] left-0 w-full" 
          : "absolute top-full left-0 w-64 rounded-b-xl border-l border-r border-white/10" 
        }`}
    >
      <div className={`${isMega ? "max-w-[1920px] mx-auto px-6 md:px-8 py-6" : "w-full"}`}>
        
        <div className={`${isMega ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-2 gap-y-2" : "flex flex-col py-2"}`}>
          {items.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              onClick={closeDropdown}
              className={`group flex items-center gap-3 transition-colors ${
                isMega 
                  ? "p-2 rounded hover:bg-white/10" 
                  : "px-6 py-3 border-b border-white/5 last:border-0 hover:text-white"
              }`}
            >
              {isMega && (
                <div className="w-7 h-7 rounded bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all shrink-0">
                  <ArrowRight size={14} />
                </div>
              )}

              <span className={`text-base font-medium ${isMega ? "text-gray-300 group-hover:text-white" : "text-gray-400 group-hover:text-white"} relative`}>
                {item.name}
                {!isMega && <span className="absolute left-0 top-0 bottom-0 w-1 bg-primary scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center" />}
              </span>
            </Link>
          ))}
        </div>

      </div>
    </motion.div>
  );
};

// --- DESKTOP NAV ITEM ---
const NavItem = ({ item, isActive }) => {
  const [isHovered, setIsHovered] = useState(false);
  const closeDropdown = () => setIsHovered(false);

  return (
    <div 
      className="relative h-full flex items-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link
        to={item.path}
        onClick={closeDropdown}
        className={`flex items-center gap-1 text-xs font-bold uppercase tracking-widest transition-colors py-8 ${
          isActive || isHovered ? 'text-primary' : 'text-gray-300 hover:text-primary'
        }`}
      >
        {item.name}
        {item.dropdown && (
          <ChevronDown 
            size={14} 
            className={`transition-transform duration-300 ${isHovered ? "rotate-180" : ""}`} 
          />
        )}
      </Link>
      
      {(isActive || isHovered) && (
        <motion.div 
          layoutId="navbar-underline"
          className="absolute bottom-6 left-0 right-0 h-[2px] bg-gradient-to-r from-primary to-secondary shadow-[0_0_10px_rgba(0,194,255,0.8)]"
          transition={{ duration: 0.3 }}
        />
      )}

      <AnimatePresence>
        {isHovered && item.dropdown && (
          <Dropdown items={item.dropdown} type={item.type} closeDropdown={closeDropdown} />
        )}
      </AnimatePresence>
    </div>
  );
};

// --- MOBILE MENU ITEM ---
const MobileNavItem = ({ item, isActive, setIsOpen }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="flex flex-col border-b border-white/10 last:border-0">
      <div 
        className="flex items-center justify-between py-4 cursor-pointer"
        onClick={() => {
          if (item.dropdown) {
            setIsExpanded(!isExpanded);
          } else {
            setIsOpen(false);
          }
        }}
      >
        <Link
          to={item.path}
          className={`text-lg sm:text-xl font-bold uppercase tracking-widest ${
            isActive ? 'text-primary' : 'text-gray-200'
          }`}
          onClick={(e) => {
             if(item.dropdown) e.preventDefault();
          }}
        >
          {item.name}
        </Link>
        {item.dropdown && (
          <div className="text-primary ml-3">
            {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </div>
        )}
      </div>
      
      <AnimatePresence>
        {isExpanded && item.dropdown && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-[#1a1a1a] rounded-lg my-2"
          >
            <div className="flex flex-col pl-3 sm:pl-4 py-2 space-y-2 max-h-[400px] overflow-y-auto custom-scrollbar">
              {item.dropdown.map((subItem, idx) => (
                <Link 
                  key={idx} 
                  to={subItem.path} 
                  className="text-sm sm:text-base text-gray-400 hover:text-white py-2 block border-l-2 border-transparent hover:border-primary pl-3 transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  {subItem.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- MAIN NAVBAR ---
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { openModal } = useModal(); // <--- 2. GET OPEN MODAL FUNCTION

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-[999] bg-black/90 backdrop-blur-md border-b border-white/5 h-20 shadow-lg shadow-primary/10 transition-all duration-300">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 md:px-12 h-full">
          <div className="flex justify-between items-center h-full"> 
            
            {/* Logo */}
            <Link to="/" onClick={() => setIsOpen(false)} className="relative z-50">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center relative"
                style={{ perspective: "500px", transformStyle: "preserve-3d" }}
              >
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ transformStyle: "preserve-3d" }}>
                  {[...Array(12)].map((_, i) => (
                    <LogoParticle key={i} color={i % 2 === 0 ? "cyan" : "green"} />
                  ))}
                </div>
                <motion.img 
                  src={logo} 
                  alt="Softwaresbazar" 
                  className="h-8 md:h-12 w-auto relative z-10 brightness-200" 
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                />
              </motion.div>
            </Link>
            
            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8 h-full">
              {navConfig.map((item) => (
                <NavItem 
                  key={item.name} 
                  item={item} 
                  isActive={location.pathname === item.path} 
                />
              ))}
              
              {/* 3. DESKTOP BUTTON: Removed Link, Added onClick={openModal} */}
              <motion.button
                onClick={openModal}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="ml-4 px-6 py-2.5 bg-transparent border border-primary text-primary font-bold uppercase text-xs tracking-widest hover:bg-primary hover:text-black transition-all duration-300 shadow-[0_0_15px_rgba(0,194,255,0.2)] rounded-sm"
              >
                Get Quote
              </motion.button>
            </div>

            {/* Mobile Toggle Button */}
            <div 
              className="lg:hidden text-white z-[1000] cursor-pointer p-2 relative flex items-center justify-center" 
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={28} className="text-primary" /> : <Menu size={28} />}
            </div>
          </div>
        </div>
      </nav>

      {/* --- MOBILE MENU OVERLAY --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed top-20 left-0 right-0 bottom-0 z-[998] bg-black/95 backdrop-blur-md pt-4 px-4 sm:px-6 overflow-y-auto"
          >
            <div className="fixed top-20 right-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="flex flex-col pb-20 relative z-10">
              {navConfig.map((item) => (
                <MobileNavItem 
                  key={item.name} 
                  item={item} 
                  isActive={location.pathname === item.path}
                  setIsOpen={setIsOpen}
                />
              ))}
              
              <div className="mt-8 pb-8">
                {/* 4. MOBILE BUTTON: Removed Link, Added onClick={openModal} */}
                <button 
                  onClick={() => { setIsOpen(false); openModal(); }}
                  className="w-full py-4 sm:py-5 bg-gradient-to-r from-primary to-blue-500 text-black font-black uppercase tracking-widest rounded-lg sm:rounded-xl shadow-[0_0_20px_rgba(0,194,255,0.4)] flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  Get Free Quote <ChevronDown className="-rotate-90" size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
