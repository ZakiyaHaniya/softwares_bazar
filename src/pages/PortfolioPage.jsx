import React, { useEffect } from 'react';
import Portfolio from '../components/Portfolio';
import SEO from '../components/SEO';
// Removed manual motion import for header since PageHeader handles it globally now
// import { motion } from 'framer-motion'; 

// --- IMPORT ALL 18 PROJECT IMAGES (Correct Extensions) ---
import img1 from '../assets/project1.jpg';
import img2 from '../assets/project2.jpg';
import img3 from '../assets/project3.jpg';
import img4 from '../assets/project4.jpg';
import img5 from '../assets/project5.jpg';
import img6 from '../assets/project6.jpg';
import img7 from '../assets/project7.jpg';
import img8 from '../assets/project8.png';
import img9 from '../assets/project9.png';
import img10 from '../assets/project10.png';
import img11 from '../assets/project11.png';
import img12 from '../assets/project12.jpg';
import img13 from '../assets/project13.png';
import img14 from '../assets/project14.png';
import img15 from '../assets/project15.jpeg';
import img16 from '../assets/project16.jpeg';
import img17 from '../assets/project17.png';
import img18 from '../assets/project18.png';

const PortfolioPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // --- FULL PROJECT DATA (18 Items) ---
  const allProjects = [
    { id: 1, title: "Dome Moda", category: "E-Commerce Website", image: img1 },
    { id: 2, title: "PKS CORPORATE", category: "Corporate Services", image: img2 },
    { id: 3, title: "Ana’z Herbals", category: "Herbals E-Commerce", image: img3 },
    { id: 4, title: "GC Global Tech", category: "Tech Solutions", image: img4 },
    { id: 5, title: "GC Dashboard", category: "Admin Panel", image: img5 },
    { id: 6, title: "Fortune Care", category: "Healthcare", image: img6 },
    { id: 7, title: "PSOF", category: "NGO / Social", image: img7 },
    { id: 8, title: "GC Global Tech", category: "Tech Solutions", image: img8 },
    { id: 9, title: "Royal Stock", category: "Stock Managment Website", image: img9 },
    { id: 10, title: "WDM Services", category: "Wedding Digital Media", image: img10 },
    { id: 11, title: "My Brand My Bottle", category: "Services Website", image: img11 },
    { id: 12, title: "Sipani City", category: "Real Estate Services", image: img12 },
    { id: 13, title: "Binay Auto Services", category: "Automotive Care", image: img13 },
    { id: 14, title: "AL Uzaan", category: "Medical Logistics", image: img14 },
    { id: 15, title: "Greenesta Farms", category: "Farmhouse Plots Services", image: img15 },
    { id: 16, title: "Naiyar International", category: "Recruitment Platform", image: img16 },
    { id: 17, title: "Ambusafe Healthtech", category: "Health-Tech Platform", image: img17 },
    { id: 18, title: "Pachewar Garh Fort", category: "Immersive heritage hotel website", image: img18 },
  ];

  return (
    // FIX: Changed pt-20 to pt-0 because PageHeader (Global Banner) is already above this.
    // The background is set to black to match the theme.
    <div className="pt-0 bg-black min-h-screen">
      <SEO 
        title="Portfolio — Case Studies & Projects" 
        description="Explore SoftwaresBazar's portfolio featuring web, mobile, and marketing projects with results-driven outcomes." 
        url="portfolio" 
      />
      
      {/* REMOVED: The manual <h1>Full Portfolio</h1> header.
         REASON: The global <PageHeader /> component (in App.jsx) already displays 
         the "PORTFOLIO" banner and title based on the route. 
         Keeping this would cause a double header or layout issues.
      */}

      {/* This uses the <Portfolio> component which handles the grid display.
        We pass 'showButton={false}' because we are already on the full portfolio page.
      */}
      <div className="py-20 px-6">
         <Portfolio projects={allProjects} showButton={false} />
      </div>
      
    </div>
  );
};

export default PortfolioPage;