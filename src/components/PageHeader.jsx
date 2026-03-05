import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion'; 

// Default banner (Fallback)
const defaultBannerUrl = "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop";

// --- BANNER MAPPING ---
const bannerMappings = {
  '/about': "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop",
  '/contact': "https://images.unsplash.com/photo-1596524430615-b46475ddff6e?q=80&w=2070&auto=format&fit=crop",
  '/portfolio': "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2055&auto=format&fit=crop",
  '/startup-website-design': "https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=2070&auto=format&fit=crop",
};

const PageHeader = () => {
  const location = useLocation();
  
  const path = location.pathname.endsWith('/') && location.pathname !== '/' 
    ? location.pathname.slice(0, -1) 
    : location.pathname;

  const bannerUrl = bannerMappings[path] || defaultBannerUrl;

  if (path === '/') return null;

  // --- LOGIC TO IDENTIFY MEGA MENU PAGES ---
  const hideTitleRoutes = [
    // --- WEB SERVICES ---
    '/website-designing',
    '/web-design',
    '/graphic-designing',
    '/startup-website-design',
    '/static-website-design',
    '/dynamic-website-design',
    '/website-redesigning',
    '/cms-development',
    '/crm-development',
    '/ecommerce-development',
    '/mobile-application',
    '/responsive-website-design',
    '/mobile-friendly-website',
    '/psd-to-html-design',
    '/landing-page-design',
    '/email-template-design',
    '/custom-website-development',
    '/multi-vendor-website',
    '/business-profile-design',
    '/informative-website-design',
    '/portfolio-website-design',
    '/website-maintenance',
    '/performance-optimization',
    '/security-audits',
    '/custom-cms-development',
    '/api-integration',
    '/quickcart-development',
    '/e-commerce-development',
    '/erp-development',
    '/web-development',
    '/ui-ux-design',
    '/e-commerce-website-design',
    '/e-commerce-website-development',
    '/e-commerce',
    '/psd-to-html',
    '/seo',


    // --- DIGITAL MARKETING ---
    '/digital-marketing',
    '/search-engine-optimization', 
    '/seo-services',
    '/local-seo',
    '/technical-seo',
    '/seo-audits',
    '/google-analytics-setup',
    '/lead-generation',
    '/smo', 
    '/pay-per-click', 
    '/ppc-services',
    '/google-ads-management',
    '/facebook-ads',
    '/linkedin-marketing',
    '/youtube-advertising',
    '/social-media-management', 
    '/social-media-marketing',
    '/remarketing-campaigns',
    '/display-advertising',
    '/affiliate-marketing',
    '/content-marketing',
    '/blog-writing',
    '/email-marketing',
    '/newsletter-campaigns',
    '/video-marketing',
    '/influencer-marketing',
    '/press-release',
    '/podcast-marketing',
    '/webinar-marketing',
    '/sms-marketing',
    '/whatsapp-marketing',
    '/chatbot-services',
    '/google-analytics',
    '/seo-audit',
    '/google-ads',
    '/ppc',

    // --- INDUSTRIES ---
    '/education',
    '/healthcare',
    '/technology',
    '/e-commerce-industry',
    '/human-resources',
    '/food-beverage',
    '/automotive',
    '/travel-tourism',
    '/photography',
    '/real-estate',
    '/logistics',
    '/publishing',
    '/entertainment',
    '/beauty-personal-care',
    '/manufacturing'
  ];

  // Identifies if the current page is a Service or Industry page
  const isMegaMenuPage = hideTitleRoutes.includes(path) || path.startsWith('/industries');

  // Smart Title Logic
  let pageTitle = path.split('/').filter(Boolean).pop().replace(/-/g, ' ');

  if (!pageTitle) pageTitle = "Page";
  if (path === '/contact') pageTitle = "CONTACT US";
  if (path === '/about') pageTitle = "ABOUT US";

  return (
    <div 
      className={`relative w-full overflow-hidden flex items-end bg-black transition-all duration-300
        ${isMegaMenuPage 
          ? "min-h-[150px] md:h-[190px]" // Smaller height for Mega Menu pages
          : "min-h-[250px] md:h-[300px]" // Default larger height for others
        }
      `}
    >
      
      {/* BACKGROUND IMAGE */}
      <motion.div 
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 bg-gray-900"
        style={{ backgroundImage: `url(${bannerUrl})` }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black via-black/80 to-transparent" />
      </motion.div>

      {/* CONTENT */}
      <div 
        className={`relative z-10 w-full max-w-[1920px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between md:items-end gap-4
          ${isMegaMenuPage ? "pb-6 pt-20" : "pb-8 pt-24"} // Adjust padding based on height
        `}
      >
        
        {/* Left Side: Title - HIDDEN for Mega Menu Pages */}
        {!isMegaMenuPage ? (
          <div className="w-full md:w-auto text-left">
             <motion.div 
               initial={{ width: 0 }} 
               animate={{ width: 30 }} 
               transition={{ duration: 0.8, delay: 0.5 }}
               className="h-1 bg-cyan-500 mb-2" 
             />
             <div className="overflow-hidden">
               <motion.h1 
                 initial={{ y: "100%" }}
                 animate={{ y: 0 }}
                 transition={{ duration: 0.8, ease: "circOut" }}
                 className="text-xl sm:text-3xl md:text-4xl font-black text-white uppercase tracking-tighter leading-tight"
               >
                 {pageTitle}
               </motion.h1>
             </div>
             <motion.p 
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.8, delay: 0.4 }}
               className="text-cyan-400 font-bold tracking-[0.2em] uppercase mt-1 text-[9px] md:text-[10px]"
             >
               Welcome To Softwaresbazar
             </motion.p>
          </div>
        ) : (
          /* Empty placeholder to push breadcrumbs to right on service pages */
          <div className="hidden md:block w-1"></div>
        )}

        {/* Right Side: Breadcrumbs (Always Visible) */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex items-center gap-2 text-[9px] md:text-[10px] font-bold tracking-widest uppercase bg-white/5 backdrop-blur-md px-3 py-1.5 md:px-5 md:py-2 rounded-full border border-white/10 w-fit hover:bg-white/10 transition-colors ml-auto md:ml-0"
        >
          <Link to="/" className="text-gray-400 hover:text-white transition-colors hover:scale-105 transform">
            Home
          </Link>
          <span className="text-cyan-500">/</span>
          <span className="text-white">
            {pageTitle}
          </span>
        </motion.div>

      </div>
    </div>
  );
};

export default PageHeader;