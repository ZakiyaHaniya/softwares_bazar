import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion"; 
import { Search, ArrowRight, Calendar, Clock } from "lucide-react";
import SEO from "../components/SEO";
import { BLOG_POSTS, CATEGORIES } from "../data/blogData"; 
import blogFallbackImage from '../assets/blog-fallback.jpg'; // Import a local fallback image

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredPosts, setFilteredPosts] = useState(BLOG_POSTS);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Filter Logic
  useEffect(() => {
    let posts = BLOG_POSTS;

    if (activeCategory !== "All") {
      posts = posts.filter((post) => post.category === activeCategory);
    }

    if (searchQuery.trim() !== "") {
      posts = posts.filter((post) =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredPosts(posts);
  }, [activeCategory, searchQuery]);

  // --- SCHEMA FOR BLOG PAGE ---
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Softwares Bazar Blog",
    "description": "Softwares Bazar Blog offers expert articles, tips & insights on software, web development, digital marketing, and tech trends.",
    "url": "https://softwaresbazar.com/Blog/",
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
    <>
      <SEO
        title="Softwares Bazar Blog – Latest Tips & Insights"
        description="Read the Softwares Bazar Blog for expert insights on software, web, marketing & tech trends. Learn tips, guides & industry news to grow your digital skills."
        url="/blog" // Changed for consistency with META_BY_PATH
        schema={schema}
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Montserrat'] overflow-x-hidden">
        
        {/* --- HERO SECTION --- */}
        <div className="relative pt-24 pb-12 px-6 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,194,255,0.1)_0%,transparent_50%)] pointer-events-none" />
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-6"
          >
            Our Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Journal</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Expert insights, industry trends, and technical guides to help your business grow in the digital era.
          </motion.p>
        </div>

        {/* --- CONTROLS SECTION (Search & Filter) --- */}
        <div className="max-w-7xl mx-auto px-6 mb-16 sticky top-20 z-30">
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between shadow-2xl">
            
            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${
                    activeCategory === cat
                      ? "bg-primary text-black shadow-[0_0_15px_rgba(0,194,255,0.4)]"
                      : "bg-black/50 text-gray-400 hover:text-white border border-white/10"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Bar */}
            <div className="relative w-full md:w-64 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={16} />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/50 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* --- BLOG GRID --- */}
        <div className="max-w-7xl mx-auto px-6 pb-32">
          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredPosts.map((post) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={post.id}
                  className="group relative h-full"
                >
                  <Link to={`/blog/${post.id}`} className="block h-full">
                    <div className="h-full bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden hover:border-primary/50 transition-all duration-500 flex flex-col relative group">
                      
                      {/* IMAGE SECTION */}
                      <div className="h-56 w-full relative overflow-hidden">
                        <img 
                          src={post.image || blogFallbackImage} // Use fallback if post.image is empty/null
                          alt={post.title} 
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                        
                        {/* Category Badge */}
                        <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary shadow-lg">
                          {post.category}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-8 flex flex-col grow">
                        <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 font-medium">
                          <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                          <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                        </div>

                        <h3 className="text-xl font-bold mb-3 leading-snug group-hover:text-primary transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        
                        <p className="text-sm text-gray-400 leading-relaxed mb-6 line-clamp-3">
                          {post.excerpt}
                        </p>

                        <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/5">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-bold text-white">
                              {post.author[0]}
                            </div>
                            <span className="text-xs text-gray-400">{post.author}</span>
                          </div>
                          <span className="text-xs font-bold uppercase tracking-widest text-secondary flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                            Read <ArrowRight size={12} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-20">
              <div className="inline-flex p-4 rounded-full bg-white/5 mb-4">
                <Search className="text-gray-500" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No articles found</h3>
              <p className="text-gray-400">Try adjusting your search or category filter.</p>
            </div>
          )}
        </div>

      </div>
    </>
  );
};

export default Blog;