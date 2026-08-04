import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiCalendar, FiClock } from "react-icons/fi";
import { formatDate } from "@utils/helpers";
import { getCatColor, getCatLabel, resolveImageUrl, resolveDate } from "@components/home/FeaturedEpisodes";
import Avatar from "@components/ui/Avatar";

const BlogCard = ({ blog, featured = false }) => {
  const catColor = getCatColor(blog.category);
  const catLabel = getCatLabel(blog.category);
  const thumbnail = resolveImageUrl(blog.thumbnail);
  const date = resolveDate(blog);

  const authorPhoto = blog.author?.avatar
    || (typeof blog.author?.photo === "string" ? blog.author.photo : "")
    || blog.authorPhoto || "";

  const authorName = blog.author?.name
    || (typeof blog.author === "string" ? blog.author : "")
    || "Anku Goyal";

  return (
    <Link to={`/blog/${blog.slug || ""}`}>
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3 }}
        className={`bg-card border border-border rounded-2xl overflow-hidden group hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 h-full flex ${
          featured ? "flex-col md:flex-row" : "flex-col"
        }`}
      >
        {/* Thumbnail */}
        <div
          className={`relative overflow-hidden flex-shrink-0 ${
            featured ? "md:w-2/5 aspect-video md:aspect-auto" : ""
          }`}
          style={!featured ? { aspectRatio: "16/9" } : {}}
        >
          <img
            src={thumbnail}
            alt={blog.title || ""}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={(e) => {
              e.target.src = `https://picsum.photos/seed/${blog._id || blog.id}/800/450`;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />

          {/* Category */}
          <div className="absolute top-3 left-3">
            <span
              className="text-xs font-bold px-3 py-1 rounded-full"
              style={{
                backgroundColor: `${catColor}25`,
                color: catColor,
                border: `1px solid ${catColor}50`,
              }}
            >
              {catLabel}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 flex flex-col flex-1">
          {featured && (
            <span className="text-primary text-xs font-bold uppercase tracking-widest mb-3 block">
              Featured Post
            </span>
          )}

          <h3
            className={`text-white font-heading font-bold group-hover:text-primary transition-colors duration-200 line-clamp-2 leading-snug mb-3 ${
              featured ? "text-xl md:text-2xl" : "text-base"
            }`}
          >
            {blog.title || ""}
          </h3>

          <p className="text-muted text-sm leading-relaxed line-clamp-2 flex-1 mb-5">
            {blog.excerpt || ""}
          </p>

          {/* Tags */}
          {blog.tags && blog.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {blog.tags.slice(0, 3).map((tag, i) => (
                <span
                  key={i}
                  className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-muted border border-border"
                >
                  #{typeof tag === "string" ? tag : ""}
                </span>
              ))}
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-border/60">
            <div className="flex items-center gap-2">
              <Avatar src={authorPhoto} alt={authorName} size="sm" />
              <span className="text-white text-xs font-semibold">
                {authorName}
              </span>
            </div>
            <div className="flex items-center gap-3 text-muted text-xs">
              <div className="flex items-center gap-1">
                <FiCalendar size={11} />
                <span>{date ? formatDate(date) : ""}</span>
              </div>
              <div className="flex items-center gap-1">
                <FiClock size={11} />
                <span>{blog.readTime || ""}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default BlogCard;