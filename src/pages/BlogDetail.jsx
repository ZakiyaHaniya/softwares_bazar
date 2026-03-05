import React, { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Calendar, User, Clock, Share2 } from "lucide-react";
import { motion } from "framer-motion";
import SEO from "../components/SEO";
import { BLOG_POSTS } from "../data/blogData";
import blogFallbackImage from '../assets/blog-fallback.jpg'; // Import a local fallback image

const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Find the post
  const post = BLOG_POSTS.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!post) {
      navigate("/blog"); // Redirect if not found
    }
  }, [id, post, navigate]);

  if (!post) return null;

  return (
    <>
      <SEO 
        title={`${post.title} | SoftwaresBazar Blog`} 
        description={post.excerpt} 
        url={`/blog/${post.id}`} // Changed for consistency with META_BY_PATH
      />

      <div className="relative z-10 min-h-screen text-white bg-[#050505] font-['Montserrat']">
        
        {/* Progress Bar (Optional nice touch) */}
        <motion.div 
          className="fixed top-0 left-0 right-0 h-1 bg-primary z-50 origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5 }} // Simplified, usually linked to scroll
        />

        <div className="max-w-4xl mx-auto px-6 pt-32 pb-20">
          
          {/* Back Button */}
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-primary transition-colors mb-8">
            <ArrowLeft size={16} /> Back to Insights
          </Link>

          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex flex-wrap gap-4 items-center text-xs font-bold uppercase tracking-widest text-secondary mb-4">
              <span className="px-3 py-1 border border-secondary/30 rounded-full bg-secondary/10">
                {post.category}
              </span>
              <span className="text-gray-500 flex items-center gap-1">
                <Clock size={14} /> {post.readTime}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 leading-tight">
              {post.title}
            </h1>

            <div className="flex items-center justify-between border-y border-white/10 py-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-blue-600 flex items-center justify-center font-bold text-black text-lg">
                  {post.author[0]}
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{post.author}</div>
                  <div className="text-xs text-gray-500 flex items-center gap-2">
                    <Calendar size={10} /> {post.date}
                  </div>
                </div>
              </div>
              <button className="p-2 rounded-full bg-white/5 hover:bg-primary hover:text-black transition-all">
                <Share2 size={18} />
              </button>
            </div>
          </motion.div>

          {/* UPDATED: Featured Visual (Real Image) */}
          <div className="w-full h-64 md:h-[450px] rounded-3xl overflow-hidden mb-12 relative shadow-2xl border border-white/10">
             <img 
               src={post.image || blogFallbackImage} // Use fallback if post.image is empty/null
               alt={post.title} 
               className="w-full h-full object-cover"
             />
             {/* Gradient Overlay for aesthetic blending */}
             <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60"></div>
          </div>

          {/* Content Body */}
          <article className="prose prose-invert prose-lg max-w-none prose-headings:font-bold prose-headings:text-white prose-p:text-gray-300 prose-a:text-primary hover:prose-a:text-secondary prose-strong:text-white prose-ul:text-gray-300 prose-li:marker:text-primary">
            {/* DangerouslySetInnerHTML is used here so you can pass HTML content in your data file. 
               This allows you to format your blogs with <h2>, <p>, <ul>, etc.
            */}
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </article>

          {/* Footer CTA */}
          <div className="mt-20 p-8 rounded-3xl bg-[#111] border border-white/10 text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to implement these strategies?</h3>
            <p className="text-gray-400 mb-8">Contact SoftwaresBazar today to elevate your business.</p>
            <Link to="/contact" className="px-8 py-3 bg-primary text-black font-bold uppercase tracking-widest rounded-lg hover:bg-white transition-all">
              Get in Touch
            </Link>
          </div>

        </div>
      </div>
    </>
  );
};

export default BlogDetail;