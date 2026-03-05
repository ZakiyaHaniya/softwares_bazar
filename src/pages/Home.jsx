import React from 'react';
import Hero from '../components/Hero';
import SEO from '../components/SEO';
import AgencyInfo from '../components/AgencyInfo';
import ServicesOverview from '../components/ServicesOverview';
import Specialists from '../components/Specialists';
import Portfolio from '../components/Portfolio';
import Testimonials from '../components/Testimonials';
import Blog from '../components/Blog';

const Home = () => {
  // --- Schema for Home Page ---
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Softwares Bazar",
    "description": "Softwares Bazar provides software, website development & digital marketing services to help businesses grow online.",
    "url": "https://softwaresbazar.com/",
    "image": "https://softwaresbazar.com/src/assets/logo.png",
    "author": {
      "@type": "Organization",
      "name": "Softwares Bazar Team"
    },
    "organization": {
      "@type": "Organization",
      "name": "Softwares Bazar"
    }
  };

  return (
    <div className="animate-in fade-in duration-700">
      <SEO 
        title="Softwares Bazar – Smart Software & Digital Solutions"
        description="Softwares Bazar offers reliable software, website & digital marketing solutions to grow your business faster. Affordable plans. Get started today!"
        url=""
        schema={schema}
      />
      
      <Hero />
      <AgencyInfo />
      <ServicesOverview />
      <Specialists />
      <Portfolio />
      <Testimonials />
      <Blog />
    </div>
  );
};

export default Home;