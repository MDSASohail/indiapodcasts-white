import { motion, AnimatePresence } from "framer-motion";
import BlogCard from "./BlogCard";
import { SkeletonGrid } from "@components/ui/SkeletonCard";

const BlogGrid = ({ blogs, loading = false }) => {
  if (loading) return <SkeletonGrid count={6} />;

  if (!blogs || blogs.length === 0) {
    return (
      <div className="text-center py-24">
        <p className="text-5xl mb-4">📝</p>
        <p className="text-white font-heading font-bold text-xl mb-2">
          No Blogs Found
        </p>
        <p className="text-muted text-sm">
          Try changing the category or filter.
        </p>
      </div>
    );
  }

  const [featuredBlog, ...restBlogs] = blogs;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={blogs.map((b) => b.id).join("-")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <BlogCard blog={featuredBlog} featured={true} />
        </motion.div>
        {restBlogs.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {restBlogs.map((blog, i) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <BlogCard blog={blog} />
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export default BlogGrid;