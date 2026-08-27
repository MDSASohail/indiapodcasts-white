import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiCalendar,
  FiClock,
  FiShare2,
  FiTwitter,
  FiLinkedin,
} from "react-icons/fi";
import { formatDate } from "@utils/helpers";
import {
  getCatColor,
  getCatLabel,
  resolveImageUrl,
  resolveDate,
} from "@components/home/FeaturedEpisodes";
import CommentSection from "./CommentSection";
import Container from "@components/ui/Container";
import Avatar from "@components/ui/Avatar";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";

const BlogDetail = ({ blog }) => {
  const catColor = getCatColor(blog.category);
  const catLabel = getCatLabel(blog.category);
  const thumbnail = resolveImageUrl(blog.thumbnail);
  const date = resolveDate(blog);

  const authorPhoto =
    blog.author?.avatar ||
    (typeof blog.author?.photo === "string" ? blog.author.photo : "") ||
    blog.authorPhoto ||
    "";

  const authorName =
    blog.author?.name ||
    (typeof blog.author === "string" ? blog.author : "") ||
    "Anku Goyal";

  // Related blogs from redux
  const { all } = useSelector((state) => state.blogs);
  const related = all
    .filter((b) => {
      const bCatSlug =
        typeof b.category === "object" ? b.category?.slug : b.category;
      const thisCatSlug =
        typeof blog.category === "object"
          ? blog.category?.slug
          : blog.category;
      return (
        bCatSlug === thisCatSlug &&
        (b._id || b.id) !== (blog._id || blog.id)
      );
    })
    .slice(0, 3);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: blog.title, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied!");
    }
  };

  // Render content blocks
  const renderBlock = (block, i) => {
    switch (block.type) {
      case "paragraph":
        return (
          <p key={i} className="text-gray-300 text-base leading-relaxed mb-4">
            {block.text || ""}
          </p>
        );
      case "heading":
        const Tag = `h${block.level || 2}`;
        const sizes = { 2: "text-2xl", 3: "text-xl", 4: "text-lg" };
        return (
          <Tag
            key={i}
            className={`text-white font-heading font-bold ${sizes[block.level || 2] || "text-xl"} mb-4 mt-6`}
          >
            {block.text || ""}
          </Tag>
        );
      case "image":
        return (
          <div key={i} className="my-6 rounded-2xl overflow-hidden border border-border">
            <img
              src={block.url || ""}
              alt={block.alt || block.caption || ""}
              className="w-full object-cover"
            />
            {block.caption && (
              <p className="text-muted text-xs text-center p-3">
                {block.caption}
              </p>
            )}
          </div>
        );
      case "video":
        return (
          <div key={i} className="my-6 rounded-2xl overflow-hidden border border-border">
            <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
              <iframe
                src={block.videoUrl || ""}
                className="absolute inset-0 w-full h-full"
                frameBorder="0"
                allowFullScreen
                title={block.caption || "Video"}
              />
            </div>
            {block.caption && (
              <p className="text-muted text-xs text-center p-3">
                {block.caption}
              </p>
            )}
          </div>
        );
      case "quote":
        return (
          <blockquote
            key={i}
            className="my-6 border-l-4 border-primary bg-card rounded-r-2xl p-6"
          >
            <p className="text-gray-300 text-lg italic leading-relaxed mb-2">
              "{block.text || ""}"
            </p>
            {block.author && (
              <p className="text-primary text-sm font-semibold">
                - {block.author}
              </p>
            )}
          </blockquote>
        );
      case "list":
        const ListTag = block.style === "numbered" ? "ol" : "ul";
        return (
          <ListTag
            key={i}
            className={`my-4 pl-5 space-y-2 ${
              block.style === "numbered" ? "list-decimal" : "list-disc"
            }`}
          >
            {(block.items || []).map((item, j) => (
              <li key={j} className="text-gray-300 text-base leading-relaxed">
                {item}
              </li>
            ))}
          </ListTag>
        );
      case "divider":
        return <hr key={i} className="border-border my-8" />;
      default:
        return null;
    }
  };

  return (
    <div className="py-10">
      <Container>
        {/* Back */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-muted hover:text-primary transition-colors text-sm"
          >
            <FiArrowLeft size={16} />
            Back to Blog
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            {/* Category + Meta */}
            <div className="flex flex-wrap items-center gap-3 mb-5">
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
              <div className="flex items-center gap-1.5 text-muted text-xs">
                <FiCalendar size={11} />
                <span>{date ? formatDate(date) : ""}</span>
              </div>
              <div className="flex items-center gap-1.5 text-muted text-xs">
                <FiClock size={11} />
                <span>{blog.readTime || ""}</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-heading font-black text-white mb-6 leading-tight">
              {blog.title || ""}
            </h1>

            {/* Author */}
            <div className="flex items-center gap-3 mb-8 pb-8 border-b border-border">
              <Avatar src={authorPhoto} alt={authorName} size="md" />
              <div>
                <p className="text-white font-semibold text-sm">{authorName}</p>
                <p className="text-muted text-xs">Founder, IndiaPodcasts</p>
              </div>
            </div>

            {/* Thumbnail */}
            <div className="rounded-2xl overflow-hidden mb-8 border border-border">
              <img
                src={thumbnail}
                alt={blog.title || ""}
                className="w-full object-cover"
                style={{ aspectRatio: "16/9" }}
                onError={(e) => {
                  e.target.src = `https://picsum.photos/seed/${blog._id || blog.id}/800/450`;
                }}
              />
            </div>

            {/* Content Blocks */}
            <div className="mb-8">
              {Array.isArray(blog.content) && blog.content.length > 0 ? (
                blog.content.map((block, i) => renderBlock(block, i))
              ) : (
                <p className="text-gray-300 text-base leading-relaxed">
                  {blog.excerpt || ""}
                </p>
              )}
            </div>

            {/* Tags */}
            {blog.tags && blog.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-border">
                {blog.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1.5 rounded-full bg-white/5 text-muted border border-border hover:border-primary hover:text-primary transition-colors cursor-pointer"
                  >
                    #{typeof tag === "string" ? tag : ""}
                  </span>
                ))}
              </div>
            )}

            {/* Share */}
            <div className="flex items-center gap-3 mt-8 pt-8 border-t border-border">
              <span className="text-muted text-sm font-medium">Share:</span>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(blog.title || "")}&url=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-card border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all"
              >
                <FiTwitter size={15} />
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-card border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all"
              >
                <FiLinkedin size={15} />
              </a>
              <button
                onClick={handleShare}
                className="w-9 h-9 rounded-full bg-card border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all"
              >
                <FiShare2 size={15} />
              </button>
            </div>

            {/* Comments */}
            <CommentSection blogId={blog._id || blog.id || ""} />
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {/* About Author */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h4 className="text-white font-heading font-bold text-base mb-4">
                About the Author
              </h4>
              <div className="flex flex-col items-center text-center">
                <Avatar
                  src={authorPhoto}
                  alt={authorName}
                  size="xl"
                  className="mb-4"
                />
                <p className="text-white font-bold text-base mb-1">
                  {authorName}
                </p>
                <p className="text-primary text-xs font-medium mb-3">
                  Financial Journalist & Founder
                </p>
                <p className="text-muted text-xs leading-relaxed">
                  Anku Goyal founded IndiaPodcasts in 2020 to give every voice a platform.
                </p>
                <Link
                  to="/team"
                  className="mt-4 text-primary text-xs font-semibold hover:underline"
                >
                  Read Full Bio →
                </Link>
              </div>
            </div>

            {/* Related Posts */}
            {related.length > 0 && (
              <div className="bg-card border border-border rounded-2xl p-6">
                <h4 className="text-white font-heading font-bold text-base mb-4">
                  Related Posts
                </h4>
                <div className="flex flex-col gap-4">
                  {related.map((b) => (
                    <Link key={b._id || b.id} to={`/blog/${b.slug || ""}`}>
                      <motion.div
                        whileHover={{ x: 4 }}
                        className="flex gap-3 group"
                      >
                        <div
                          className="relative flex-shrink-0 rounded-xl overflow-hidden"
                          style={{ width: "80px", aspectRatio: "16/9" }}
                        >
                          <img
                            src={resolveImageUrl(b.thumbnail)}
                            alt={b.title || ""}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.src = `https://picsum.photos/seed/${b._id || b.id}/800/450`;
                            }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-xs font-semibold line-clamp-2 group-hover:text-primary transition-colors leading-snug">
                            {b.title || ""}
                          </p>
                          <p className="text-muted text-xs mt-1">
                            {b.readTime || ""}
                          </p>
                        </div>
                      </motion.div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Newsletter CTA */}
            <div className="bg-gradient-to-br from-primary/20 to-card border border-primary/30 rounded-2xl p-6 text-center">
              <p className="text-white font-bold text-base mb-2">
                Stay Updated
              </p>
              <p className="text-muted text-xs mb-4 leading-relaxed">
                Get the latest episodes and blogs in your inbox.
              </p>
              <Link to="/#newsletter" className="btn-primary text-sm w-full">
                Subscribe Now
              </Link>
            </div>
          </motion.div>
        </div>
      </Container>
    </div>
  );
};

export default BlogDetail;