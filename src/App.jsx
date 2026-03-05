import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ModalProvider } from './context/ModalContext';
import QuoteModal from './components/QuoteModal';       

// --- COMPONENTS ---
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Contact from './components/Contact'; 
import PageHeader from './components/PageHeader';
import WhatsAppButton from './components/WhatsAppButton'; 

// --- PAGES ---
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import PortfolioPage from './pages/PortfolioPage';
import ContactUS from './pages/ContactUS'; 
import TermsConditions from './pages/TermsConditions';
import PrivacyPolicy from './pages/PrivacyPolicy';
// NEW BLOG PAGES
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';

// Services Pages
import WebsiteDesigning from './pages/WebsiteDesigning';
import WebDevelopment from './pages/WebDevelopment';
import GraphicDesigning from './pages/GraphicDesigning';
import DigitalMarketing from './pages/DigitalMarketing';
import MobileApplication from './pages/MobileApplication';
import ECommerce from './pages/ECommerce';
import SEO from './pages/SEO';
import SMO from './pages/SMO';
import SMSMarketing from './pages/SMSMarketing';
import EmailMarketing from './pages/EmailMarketing';
import WhatsAppMarketing from './pages/WhatsAppMarketing';
import LeadGeneration from './pages/LeadGeneration';
import ChatbotServices from './pages/ChatbotServices';

// Service Deep-Dive Pages
import AffiliateMarketing from './pages/AffiliateMarketing';
import APIIntegration from './pages/APIIntegration';
import BlogWriting from './pages/BlogWriting';
import BusinessProfileDesign from './pages/BusinessProfileDesign';
import CMSDevelopment from './pages/CMSDevelopment';
import ContentMarketing from './pages/ContentMarketing';
import CorporateWebsiteDesign from './pages/CorporateWebsiteDesign';
import CRMDevelopment from './pages/CRMDevelopment';
import CustomCMSDevelopment from './pages/CustomCMSDevelopment';
import CustomWebsiteDevelopment from './pages/CustomWebsiteDevelopment';
import DisplayAdvertising from './pages/DisplayAdvertising';
import DynamicWebsiteDesign from './pages/DynamicWebsiteDesign';
import EcommerceDevelopment from './pages/EcommerceDevelopment';
import EmailTemplateDesign from './pages/EmailTemplateDesign';
import ERPDevelopment from './pages/ERPDevelopment';
import FacebookAds from './pages/FacebookAds';
import FreeWebsiteDesign from './pages/FreeWebsiteDesign';
import GoogleAds from './pages/GoogleAds';
import GoogleAnalytics from './pages/GoogleAnalytics';
import InfluencerMarketing from './pages/InfluencerMarketing';
import InformativeWebsiteDesign from './pages/InformativeWebsiteDesign';
import LandingPageDesign from './pages/LandingPageDesign';
import LinkedInMarketing from './pages/LinkedInMarketing';
import LocalSEO from './pages/LocalSEO';
import MobileFriendlyWebsite from './pages/MobileFriendlyWebsite';
import MultiVendorWebsite from './pages/MultiVendorWebsite';
import NewsletterCampaigns from './pages/NewsletterCampaigns';
import PerformanceOptimization from './pages/PerformanceOptimization';
import PodcastMarketing from './pages/PodcastMarketing';
import PortfolioWebsiteDesign from './pages/PortfolioWebsiteDesign';
import PsDtoHtml from './pages/PsDtoHtml';
import WebsiteMaintenance from './pages/WebsiteMaintenance';
import ProgressiveWebApps from './pages/ProgressiveWebApps';
import QuickCartDevelopment from './pages/QuickCartDevelopment';
import ResponsiveWebsiteDesign from './pages/ResponsiveWebsiteDesign';
import SaasDevelopment from './pages/SaasDevelopment';
import SecurityAudits from './pages/SecurityAudits';
import SeoServices from './pages/SeoServices';
import SEOAudits from './pages/SEOAudits';
import StartupWebsiteDesign from './pages/StartupWebsiteDesign';
import PPC from './pages/PPC';
import PressRelease from './pages/PressRelease';  
import Remarketing from './pages/Remarketing';
import SocialMediaManagement from './pages/SocialMediaManagement';
import TechnicalSeo from "./pages/TechnicalSeo";
import UIUXDesign from './pages/UIUXDesign';
import VideoMarketing from './pages/VideoMarketing';
import WebinarMarketing from './pages/WebinarMarketing';
import WebsiteRedesign from './pages/WebsiteRedesigning';
import StaticWebsiteDesign from './pages/StaticWebsiteDesign';
import YouTubeAdvertising from './pages/YouTubeAdvertising';
import HeadSEO from './components/SEO';


// --- Industries pages ---
import Education from './pages/industries/Education';
import Healthcare from './pages/industries/Healthcare';
import Technology from './pages/industries/Technology';
import ECommerceIndustry from './pages/industries/ECommerceIndustry';
import HumanResources from './pages/industries/HumanResources';
import FoodAndBeverage from './pages/industries/FoodAndBeverage';
import Automotive from './pages/industries/Automotive';
import TravelAndTourism from './pages/industries/TravelAndTourism';
import Photography from './pages/industries/Photography';
import RealEstate from './pages/industries/RealEstate';
import Logistics from './pages/industries/Logistics';
import Publishing from './pages/industries/Publishing';
import Entertainment from './pages/industries/Entertainment';
import BeautyAndPersonalCare from './pages/industries/BeautyAndPersonalCare';
import Manufacturing from './pages/industries/Manufacturing';

const OG_IMAGE = 'https://softwaresbazar.com/assets/social/logo.png';
const SITE_NAME = 'Softwares Bazar';
const DEFAULT_TYPE = 'website';

const META_BY_PATH = {
  '/blog': {
    title: 'Digital Insights & Tech Trends | SoftwaresBazar Blog',
    description: 'Explore expert articles on web development, SEO strategies, and digital marketing trends to grow your business online.',
    canonical: 'https://softwaresbazar.com/blog',
  },
  '/website-designing': {
    title: 'Website Designing Services – SoftwaresBazar Experts',
    description: 'Professional website designing solutions to build stunning, responsive sites that elevate your brand, engage users & boost conversions. Get a custom design today!',
    canonical: 'https://softwaresbazar.com/website-designing',
  },
  '/psd-to-html': {
    title: 'PSD to HTML Design Services | Pixel Perfect Coding',
    description: 'Get professional PSD to HTML design with clean, responsive, and SEO-friendly code. We convert designs into fast-loading, browser-ready websites Today.',
    canonical: 'https://softwaresbazar.com/psd-to-html',
  },
  '/multi-vendor-website': {
    title: 'Multi Vendor Website Development Pro | SoftwaresBazar',
    description: 'Build a powerful multi vendor website with SoftwaresBazar. Get advanced marketplace features for seamless vendor onboarding, secure payments and growth today.',
    canonical: 'https://softwaresbazar.com/multi-vendor-website',
  },
  '/website-maintenance': {
    title: 'Website Maintenance Services for Secure, Fast Sites',
    description: 'Professional website maintenance services to keep your site secure, fast, and updated. Fix bugs, improve performance, and ensure smooth uptime support.',
    canonical: 'https://softwaresbazar.com/website-maintenance',
  },
  '/custom-cms-development': {
    title: 'Custom CMS Development Services | SoftwaresBazar India',
    description: 'Get secure, scalable Custom CMS Development tailored to your business. We build fast, SEO-friendly, and easy-to-manage CMS solutions for growth success.',
    canonical: 'https://softwaresbazar.com/custom-cms-development',
  },
  '/ecommerce-development': {
    title: 'E-Commerce Development Services | SoftwaresBazar',
    description: 'Grow your online store with expert E-Commerce Development services. SoftwaresBazar builds secure, scalable, high-converting eCommerce websites that sell.',
    canonical: 'https://softwaresbazar.com/ecommerce-development',
  },
  '/website-redesigning': {
    title: 'Website Redesign Services | SoftwaresBazar',
    description: 'Upgrade your website with professional Website Redesign services. SoftwaresBazar improves design, speed, UX, and performance to boost conversions.',
    canonical: 'https://softwaresbazar.com/website-redesigning',
  },
  '/landing-page-design': {
    title: 'Landing Page Design Services | SoftwaresBazar',
    description: 'Boost conversions with professional Landing Page Design services by SoftwaresBazar. We create fast, responsive, and high-converting landing pages.',
    canonical: 'https://softwaresbazar.com/landing-page-design',
  },
  '/business-profile-design': {
    title: 'Business Profile Design Services | SoftwaresBazar',
    description: 'Get professional Business Profile Design services to showcase your brand clearly. SoftwaresBazar creates impactful, modern company profiles for growth.',
    canonical: 'https://softwaresbazar.com/business-profile-design',
  },
  '/performance-optimization': {
    title: 'Performance Optimization Services | SoftwaresBazar',
    description: 'Improve website speed, Core Web Vitals, and performance with expert optimization services. SoftwaresBazar helps deliver faster, smoother user experiences.',
    canonical: 'https://softwaresbazar.com/performance-optimization',
  },
  '/erp-development': {
    title: 'ERP Development Services for Businesses | SoftwaresBazar',
    description: 'Streamline business operations with custom ERP Development solutions. SoftwaresBazar delivers scalable, secure ERP systems to boost efficiency.',
    canonical: 'https://softwaresbazar.com/erp-development',
  },
  '/static-website-design': {
    title: 'Professional Static Website Design | SoftwaresBazar',
    description: 'Get fast, secure Static Website Design services from SoftwaresBazar. We create SEO-friendly, responsive static websites for businesses and startups online',
    canonical: 'https://softwaresbazar.com/static-website-design',
  },
  '/cms-development': {
    title: 'CMS Development Services | Custom CMS by SoftwaresBazar',
    description: 'Get powerful CMS Development solutions with SoftwaresBazar. We create secure, scalable, and easy-to-manage content management systems for growth.',
    canonical: 'https://softwaresbazar.com/cms-development',
  },
  '/responsive-website-design': {
    title: 'Responsive Website Design Services | SoftwaresBazar',
    description: 'Get a responsive website design that looks perfect on all devices. SoftwaresBazar creates fast, mobile-friendly, SEO-ready websites for user experience.',
    canonical: 'https://softwaresbazar.com/responsive-website-design',
  },
  '/email-template-design': {
    title: 'Email Template Design Services | SoftwaresBazar',
    description: 'Boost email engagement with professional Email Template Design services. SoftwaresBazar creates responsive, brand-focused, conversion-ready email templates.',
    canonical: 'https://softwaresbazar.com/email-template-design',
  },
  '/informative-website-design': {
    title: 'Informative Website Design Services | SoftwaresBazar',
    description: 'Create professional and user-friendly informative websites with SoftwaresBazar. We design fast, responsive websites that clearly showcase your business details.',
    canonical: 'https://softwaresbazar.com/informative-website-design',
  },
  '/security-audits': {
    title: 'Expert Security Audits Services | SoftwaresBazar IT',
    description: 'Protect your business with professional Security Audits from SoftwaresBazar. We identify vulnerabilities, ensure compliance, and strengthen IT systems.',
    canonical: 'https://softwaresbazar.com/security-audits',
  },
  '/api-integration': {
    title: 'API Integration Services | SoftwaresBazar Experts',
    description: 'Seamlessly connect systems with professional API Integration services. SoftwaresBazar delivers secure, scalable, and reliable API solutions for brands.',
    canonical: 'https://softwaresbazar.com/api-integration',
  },
  '/webinar-marketing': {
    title: 'Best Webinar Marketing Software Hub | SoftwaresBazar',
    description: 'Host engaging sessions with webinar-marketing software. SoftwaresBazar offers scalable, secure digital tools to boost your leads, sales, and business growth.',
    canonical: 'https://softwaresbazar.com/webinar-marketing',
  },
  '/ppc': {
    title: 'High-ROI Pay Per Click (PPC) Management Services | SoftwaresBazar',
    description: 'Drive instant traffic with our Pay Per Click (PPC) services. SoftwaresBazar offers scalable, secure digital tools to optimize your ad spend, leads, and business growth.',
    canonical: 'https://softwaresbazar.com/ppc',
  },
  '/linkedin-marketing': {
    title: 'Best LinkedIn-Marketing Software Hub | SoftwaresBazar',
    description: 'Generate B2B leads with linkedin-marketing software. SoftwaresBazar offers scalable and secure digital tools to boost your brand reach and business growth.',
    canonical: 'https://softwaresbazar.com/linkedin-marketing',
  },
  '/display-advertising': {
    title: 'Best Display-Advertising Software Hub | SoftwaresBazar',
    description: 'Boost brand visibility with display-advertising software. SoftwaresBazar offers scalable and secure digital tools to track ad reach and your business growth.',
    canonical: 'https://softwaresbazar.com/display-advertising',
  },
  '/email-marketing': {
    title: 'Best Email-Marketing Software Hub | SoftwaresBazar',
    description: 'Drive ROI with our email-marketing software. SoftwaresBazar offers scalable and secure digital tools to automate campaigns and boost your business growth.',
    canonical: 'https://softwaresbazar.com/email-marketing',
  },
  '/influencer-marketing': {
    title: 'Best Influencer-Marketing Software Hub | SoftwaresBazar',
    description: 'Boost your brand with influencer-marketing software. SoftwaresBazar offers scalable, secure digital tools to track campaigns and drive your business growth.',
    canonical: 'https://softwaresbazar.com/influencer-marketing',
  },
  '/google-ads': {
    title: 'Top Google-Ads Management Solutions | SoftwaresBazar',
    description: 'Maximize ROI with our google-ads software. SoftwaresBazar offers scalable and secure digital tools to track ad spend and drive your global business growth.',
    canonical: 'https://softwaresbazar.com/google-ads',
  },
  '/youtube-advertising': {
    title: 'Best Youtube-Advertising Software Hub | SoftwaresBazar',
    description: 'Grow your reach with youtube-advertising software. SoftwaresBazar offers scalable and secure digital tools to track video ads and boost your business growth.',
    canonical: 'https://softwaresbazar.com/youtube-advertising',
  },
  '/affiliate-marketing': {
    title: 'Best Affiliate-Marketing Software Hub | SoftwaresBazar',
    description: 'Scale your earnings with affiliate-marketing software. SoftwaresBazar offers scalable and secure digital tools to track referrals and boost business growth.',
    canonical: 'https://softwaresbazar.com/affiliate-marketing',
  },
  '/newsletter-campaigns': {
    title: 'Best Newsletter-Campaigns Software Hub | SoftwaresBazar',
    description: 'Engage your audience with newsletter-campaigns software. SoftwaresBazar offers scalable, secure digital tools to track emails and boost your business growth.',
    canonical: 'https://softwaresbazar.com/newsletter-campaigns',
  },
  '/press-release': {
    title: 'Best Press-Release Software Solutions | SoftwaresBazar',
    description: 'Boost your brand visibility with press-release software. SoftwaresBazar offers scalable, secure digital tools to track media reach and your business growth.',
    canonical: 'https://softwaresbazar.com/press-release',
  },
  '/startup-website-design': {
    title: 'Startup Website Development | SoftwareBazar',
    description: 'SoftwareBazar is a trusted startup website development company in Delhi NCR and Noida, delivering scalable, SEO-friendly, and conversion-focused websites.',
    canonical: 'https://softwaresbazar.com/startup-website-design',
  },

  
  // Industries: SEO meta
  '/industries/education': {
    title: 'Expert Education Software Solutions',
    description: 'Empower learning with our advanced education software. SoftwaresBazar offers scalable digital tools to enhance teaching, student engagement, and efficiency.',
    canonical: 'https://softwaresbazar.com/industries/education'
  },
  '/industries/healthcare': {
    title: 'Advanced Healthcare Software Solutions',
    description: 'Optimize patient care with our expert healthcare software. SoftwaresBazar delivers secure, scalable, and data-driven solutions for modern medical needs.',
    canonical: 'https://softwaresbazar.com/industries/healthcare'
  },
  '/industries/technology': {
    title: 'Innovative Technology Solutions Hub',
    description: 'Stay ahead with our cutting-edge technology solutions. SoftwaresBazar delivers innovative, scalable, and modern digital tools to drive your business growth.',
    canonical: 'https://softwaresbazar.com/industries/technology'
  },
  '/industries/e-commerce': {
    title: 'Best Ecommerce Software Solutions',
    description: 'Grow your online store with our expert ecommerce software. SoftwaresBazar provides scalable, secure, and smart digital tools to boost your sales and growth.',
    canonical: 'https://softwaresbazar.com/industries/e-commerce'
  },
  '/industries/human-resources': {
    title: 'Best Human Resources Software Solutions',
    description: 'Streamline your workforce with our human resources software. SoftwaresBazar offers scalable and secure tools to manage recruitment, payroll, and HR tasks.',
    canonical: 'https://softwaresbazar.com/industries/human-resources'
  },
  '/industries/food-and-beverage': {
    title: 'Best Food Beverage Software Solutions',
    description: 'Scale your business with food-beverage software solutions. SoftwaresBazar offers secure and smart digital tools to optimize your supply chain and sales.',
    canonical: 'https://softwaresbazar.com/industries/food-and-beverage'
  },
  '/industries/automotive': {
    title: 'Best Automotive Software Solutions',
    description: 'Drive innovation with our automotive software solutions. SoftwaresBazar offers scalable and secure digital tools to optimize your dealership and auto sales.',
    canonical: 'https://softwaresbazar.com/industries/automotive'
  },
  '/industries/travel-and-tourism': {
    title: 'Best Travel Tourism Software Solutions',
    description: 'Scale your agency with our travel-tourism software. SoftwaresBazar offers secure and smart digital tools to optimize bookings, tours, and customer growth.',
    canonical: 'https://softwaresbazar.com/industries/travel-and-tourism'
  },
  '/industries/photography': {
    title: 'Professional Photography Software Hub',
    description: 'Elevate your lens work with our photography software. SoftwaresBazar provides secure, scalable digital tools to manage portfolios, bookings, and your growth.',
    canonical: 'https://softwaresbazar.com/industries/photography'
  },
  '/industries/real-estate': {
    title: 'Best Real Estate Software Solutions',
    description: 'Manage properties easily with our real-estate software. SoftwaresBazar offers scalable and secure digital tools to boost your listings, leads, and sales.',
    canonical: 'https://softwaresbazar.com/industries/real-estate'
  },
  '/industries/logistics': {
    title: 'Best Logistics Software Solutions',
    description: 'Optimize your supply chain with our logistics software. SoftwaresBazar offers scalable and secure digital tools to track shipments and boost your growth.',
    canonical: 'https://softwaresbazar.com/industries/logistics'
  },
  '/industries/publishing': {
    title: 'Best Publishing Software Solutions',
    description: 'Streamline your content with our publishing software. SoftwaresBazar offers scalable and secure digital tools to manage books, media, and business growth.',
    canonical: 'https://softwaresbazar.com/industries/publishing'
  },
  '/industries/entertainment': {
    title: 'Best Entertainment Software Solutions',
    description: 'Elevate your media brand with our entertainment software. SoftwaresBazar offers scalable and secure digital tools to manage content, fans, and your growth.',
    canonical: 'https://softwaresbazar.com/industries/entertainment'
  },
  '/industries/beauty-and-personal-care': {
    title: 'Best Beauty Personal Care Software',
    description: 'Elevate your brand with beauty-personal-care software. SoftwaresBazar offers scalable, secure digital tools to manage bookings, sales, and business growth.',
    canonical: 'https://softwaresbazar.com/industries/beauty-and-personal-care'
  },
  '/industries/manufacturing': {
    title: 'Best Manufacturing Software Solutions',
    description: 'Optimize production with our manufacturing software. SoftwaresBazar offers scalable and secure digital tools to track supply chains and boost your growth.',
    canonical: 'https://softwaresbazar.com/industries/manufacturing'
  },
};

function toJsonLd({ title, description, canonical }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: canonical,
    image: OG_IMAGE,
    author: { '@type': 'Organization', name: SITE_NAME },
    publisher: { '@type': 'Organization', name: SITE_NAME },
  };
}

// --- LAYOUT WRAPPER ---
const Layout = ({ children }) => {
  const location = useLocation();
  const isContactPage = location.pathname === '/contact';
  const meta = META_BY_PATH[location.pathname];

  return (
    <div className="min-h-screen bg-black text-white flex flex-col relative w-full overflow-x-hidden">
      {meta && (
        <HeadSEO
          title={meta.title}
          description={meta.description}
          url={meta.canonical}
          image={OG_IMAGE}
          schema={toJsonLd(meta)}
        />
      )}
      <Navbar />
      <PageHeader />
      <main className="grow">
        {children}
      </main>
      {!isContactPage && <Contact />}
      <Footer />
      <QuoteModal />
      {/* FLOATING WHATSAPP BUTTON ADDED HERE */}
      <WhatsAppButton />
    </div>
  );
};

function App() {
  return (
    <ModalProvider>
      <Router>
        <ScrollToTop />
        <Layout>
            <Routes>
              {/* Main Pages */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/contact" element={<ContactUS />} />
              <Route path="/terms-and-conditions" element={<TermsConditions />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              
              {/* BLOG PAGES */}
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogDetail />} />

              {/* Primary Services */}
              <Route path="/website-designing" element={<WebsiteDesigning />} />
              <Route path="/web-development" element={<WebDevelopment />} />
              <Route path="/graphic-designing" element={<GraphicDesigning />} />
              <Route path="/digital-marketing" element={<DigitalMarketing />} />
              <Route path="/mobile-application" element={<MobileApplication />} />
              <Route path="/e-commerce" element={<ECommerce />} />
              <Route path="/seo" element={<SEO />} />
              <Route path="/smo" element={<SMO />} />
              <Route path="/sms-marketing" element={<SMSMarketing />} />
              <Route path="/email-marketing" element={<EmailMarketing />} />
              <Route path="/whatsapp-marketing" element={<WhatsAppMarketing />} />
              <Route path="/lead-generation" element={<LeadGeneration />} />
              <Route path="/chatbot-services" element={<ChatbotServices />} />

              {/* Specialized Marketing & Development Routes */}
              <Route path="/affiliate-marketing" element={<AffiliateMarketing />} />
              <Route path="/api-integration" element={<APIIntegration />} />
              <Route path="/blog-writing" element={<BlogWriting />} />
              <Route path="/business-profile-design" element={<BusinessProfileDesign />} />
              <Route path="/cms-development" element={<CMSDevelopment />} />
              <Route path="/content-marketing" element={<ContentMarketing />} />
              <Route path="/corporate-website-design" element={<CorporateWebsiteDesign />} />
              <Route path="/crm-development" element={<CRMDevelopment />} />
              <Route path="/custom-cms-development" element={<CustomCMSDevelopment />} />
              <Route path="/custom-website-development" element={<CustomWebsiteDevelopment />} />
              <Route path="/display-advertising" element={<DisplayAdvertising />} />
              <Route path="/dynamic-website-design" element={<DynamicWebsiteDesign />} />
              <Route path="/ecommerce-development" element={<EcommerceDevelopment />} />
              <Route path="/email-template-design" element={<EmailTemplateDesign />} />
              <Route path="/erp-development" element={<ERPDevelopment />} />
              <Route path="/facebook-ads" element={<FacebookAds />} />
              <Route path="/free-website-design" element={<FreeWebsiteDesign />} />
              <Route path="/google-ads" element={<GoogleAds />} />
              <Route path="/google-analytics" element={<GoogleAnalytics />} />
              <Route path="/influencer-marketing" element={<InfluencerMarketing />} />
              <Route path="/informative-website-design" element={<InformativeWebsiteDesign />} />
              <Route path="/landing-page-design" element={<LandingPageDesign />} />
              <Route path="/linkedin-marketing" element={<LinkedInMarketing />} />
              <Route path="/local-seo" element={<LocalSEO />} />
              <Route path="/mobile-friendly-website" element={<MobileFriendlyWebsite />} />
              <Route path="/multi-vendor-website" element={<MultiVendorWebsite />} />
              <Route path="/newsletter-campaigns" element={<NewsletterCampaigns />} />
              <Route path="/performance-optimization" element={<PerformanceOptimization />} />
              <Route path="/podcast-marketing" element={<PodcastMarketing />} />
              <Route path="/portfolio-website-design" element={<PortfolioWebsiteDesign />} />
              <Route path="/psd-to-html" element={<PsDtoHtml />} />
              <Route path="/progressive-web-apps" element={<ProgressiveWebApps />} />
              <Route path="/quickcart-development" element={<QuickCartDevelopment />} />
              <Route path="/responsive-website-design" element={<ResponsiveWebsiteDesign />} />
              <Route path="/saas-development" element={<SaasDevelopment />} />
              <Route path="/security-audits" element={<SecurityAudits />} />
              <Route path="/seo-services" element={<SeoServices />} />
              <Route path="/seo-audits" element={<SEOAudits />} />
              <Route path="/ppc" element={<PPC />} />
              <Route path="/press-release" element={<PressRelease />} />
              <Route path="/remarketing" element={<Remarketing />} />
              <Route path="/social-media-management" element={<SocialMediaManagement />} />
              <Route path="/technical-seo" element={<TechnicalSeo />} />
              <Route path="/ui-ux-design" element={<UIUXDesign />} />
              <Route path="/video-marketing" element={<VideoMarketing />} />
              <Route path="/webinar-marketing" element={<WebinarMarketing />} />
              <Route path="/youtube-advertising" element={<YouTubeAdvertising />} />
              <Route path="/website-maintenance" element={<WebsiteMaintenance />} />
              <Route path="/website-redesigning" element={<WebsiteRedesign />} />
              <Route path="/static-website-design" element={<StaticWebsiteDesign />} />
              <Route path="/startup-website-design" element={<StartupWebsiteDesign />} />

              {/* Industries Routes */}
              <Route path="/industries/education" element={<Education />} />
              <Route path="/industries/healthcare" element={<Healthcare />} />
              <Route path="/industries/technology" element={<Technology />} />
              <Route path="/industries/e-commerce" element={<ECommerceIndustry />} />
              <Route path="/industries/human-resources" element={<HumanResources />} />
              <Route path="/industries/food-and-beverage" element={<FoodAndBeverage />} />
              <Route path="/industries/automotive" element={<Automotive />} />
              <Route path="/industries/travel-and-tourism" element={<TravelAndTourism />} />
              <Route path="/industries/photography" element={<Photography />} />
              <Route path="/industries/real-estate" element={<RealEstate />} />
              <Route path="/industries/logistics" element={<Logistics />} />
              <Route path="/industries/publishing" element={<Publishing />} />
              <Route path="/industries/entertainment" element={<Entertainment />} />
              <Route path="/industries/beauty-and-personal-care" element={<BeautyAndPersonalCare />} />
              <Route path="/industries/manufacturing" element={<Manufacturing />} />
            </Routes>
          </Layout>
        </Router>
      </ModalProvider>
  );
}

export default App;