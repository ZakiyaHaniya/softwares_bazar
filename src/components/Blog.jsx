import React from "react";
import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom"; 
import { BLOG_POSTS } from "../data/blogData"; // Importing real data
import blogFallbackImage from '../assets/blog-fallback.jpg'; // Import a local fallback image

// --- Single Blog Card Component with 3D Animation ---
const BlogCard = ({ post, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      viewport={{ once: true }}
      style={{ perspective: 1000 }} // Needed for 3D effect
    >
      <motion.div
        whileHover={{ 
          scale: 1.03, 
          rotateX: 5, 
          rotateY: 5,
          boxShadow: "0 20px 40px rgba(0, 194, 255, 0.2)"
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="group h-full bg-[#1a1a1a] border border-white/10 rounded-2xl overflow-hidden flex flex-col transform-style-3d"
      >
        {/* Image Container */}
        <div className="relative h-56 overflow-hidden">
          <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
          <motion.img
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.6 }}
            src={post.image || blogFallbackImage} // Use fallback if post.image is empty/null
            alt={post.title}
            className="w-full h-full object-cover"
          />
          {/* Category Badge */}
          <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary z-20">
             {post.category}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex-grow flex flex-col justify-between relative bg-[#1a1a1a] group-hover:bg-[#222] transition-colors">
          
          <div>
            {/* Date */}
            <div className="flex items-center gap-2 text-primary font-medium text-sm mb-4">
              <Calendar size={16} />
              <span>{post.date}</span>
            </div>
            
            {/* Title */}
            <h3 className="text-2xl font-bold text-white mb-6 leading-snug group-hover:text-primary transition-colors line-clamp-2">
              {post.title}
            </h3>
          </div>
          
          {/* Button */}
          <div>
            <Link to={`/blog/${post.id}`}>
                <motion.button 
                  whileHover="hover"
                  className="relative overflow-hidden px-8 py-3 bg-primary text-black font-bold uppercase text-sm tracking-wider rounded-sm w-full sm:w-auto"
                >
                  <motion.span 
                    variants={{ hover: { x: -5 } }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="inline-block"
                  >
                    Learn More
                  </motion.span>
                  <motion.span
                    variants={{ hover: { x: 0, opacity: 1 } }}
                    initial={{ x: 20, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="absolute right-4 top-1/2 -translate-y-1/2"
                  >
                    <ArrowRight size={18} />
                  </motion.span>
                </motion.button>
            </Link>
          </div>

          {/* Decorative Bottom Border from image */}
          <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "40%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 + index * 0.2 }}
              className="h-full bg-primary" 
            />
          </div>

        </div>
      </motion.div>
    </motion.div>
  );
};

// --- Main Blog Section Component ---
const Blog = () => {
  // Get only the first 3 posts for the home page section
  const latestPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      
      {/* Subtle Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Title */}
        <div className="mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-black text-white uppercase"
          >
            Read Our Latest <br />
            <span className="text-primary">Blogs</span>
          </motion.h2>
        </div>

        {/* Grid of Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestPosts.map((post, index) => (
            <BlogCard key={post.id} post={post} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Blog;