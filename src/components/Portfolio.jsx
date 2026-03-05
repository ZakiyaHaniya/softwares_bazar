import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

// --- REPLACE THESE WITH YOUR ACTUAL IMAGES ---
import img1 from '../assets/project1.jpg'; 
import img2 from '../assets/project2.jpg'; 
import img3 from '../assets/project3.jpg'; 

const featuredProjects = [
  { id: 1, title: "Dome Moda", category: "E-Commerce Website", image: img1 },
  { id: 2, title: "PKS CORPORATE", category: "Corporate Services", image: img2 },
  { id: 3, title: "Ana’z Herbals", category: "E-Commerce Herbals Website", image: img3 },
];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative w-full rounded-2xl overflow-hidden bg-[#111] border border-white/10 shadow-lg"
    >
      {/* IMAGE CONTAINER 
         - w-full h-auto: Fits the image's natural size (no cropping).
         - block: Removes extra bottom spacing.
      */}
      <div className="relative w-full h-auto overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-auto block transition-transform duration-700 group-hover:scale-110"
        />

        {/* TEXT OVERLAY (Inside Image)
           - Absolute Bottom: Sits at the bottom of the image.
           - Gradient: Ensures text is readable over any image.
        */}
        <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black via-black/80 to-transparent pt-12">
          <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-gray-300 text-xs font-bold uppercase tracking-widest">
            {project.category}
          </p>
        </div>

        {/* Hover Shine Effect */}
        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none mix-blend-overlay" />
      </div>
      
    </motion.div>
  );
};

const Portfolio = ({ projects = featuredProjects, showButton = true }) => {
  return (
    <section id="portfolio" className="py-24 bg-black relative overflow-hidden">
      
      {/* Background Line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-black text-white mb-4"
          >
            Best Plan Organization <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Arrangements
            </span>
          </motion.h2>
          <div className="w-24 h-1 bg-white/20 mx-auto rounded-full mt-6" />
        </div>

        {/* Grid Layout - 'items-start' aligns cards to the top to handle uneven heights gracefully */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* More Portfolio Button */}
        {showButton && (
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-20 flex justify-center"
          >
            <Link to="/portfolio">
              <button className="relative px-12 py-4 bg-[#1a1a1a] border border-white/10 text-white font-bold uppercase tracking-widest overflow-hidden group">
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out z-0" />
                <span className="relative z-10 flex items-center gap-3 group-hover:text-black transition-colors duration-300">
                  More Portfolio <ArrowRight size={20} />
                </span>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary z-10" />
              </button>
            </Link>
          </motion.div>
        )}

      </div>
    </section>
  );
};

export default Portfolio;