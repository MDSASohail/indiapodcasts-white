import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiCalendar, FiClock, FiArrowRight } from "react-icons/fi";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchBlogs } from "@store/slices/blogsSlice";
import { blogs as fallbackBlogs } from "@data/blogs";
import { formatDate } from "@utils/helpers";
import { getCatColor, getCatLabel, resolveImageUrl, resolveDate } from "./FeaturedEpisodes";
import SectionWrapper from "@components/ui/SectionWrapper";
import Container from "@components/ui/Container";

const LatestBlogs = () => {
  const dispatch = useDispatch();
  const { all } = useSelector((state) => state.blogs);

  useEffect(() => {
    if (all.length === 0) dispatch(fetchBlogs({ limit: 3, sort: "newest" }));
  }, [dispatch, all.length]);

  const sourceData = all.length > 0 ? all : fallbackBlogs;
  const latest = [...sourceData]
    .sort((a, b) => new Date(resolveDate(b)) - new Date(resolveDate(a)))
    .slice(0, 3);

  const getAuthorPhoto = (blog) => {
    if (blog.author?.avatar) return blog.author.avatar;
    return blog.authorPhoto || "";
  };

  const getAuthorName = (blog) => {
    if (blog.author?.name) return blog.author.name;
    if (typeof blog.author === "string") return blog.author;
    return "Anku Goyal";
  };

  return (
    <SectionWrapper>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
        >
          <div>
            <h2 className="section-title">
              Latest <span className="gradient-text">Blogs</span>
            </h2>
            <p className="section-subtitle">
              Insights, analysis and stories from our editors
            </p>
          </div>
          <Link
            to="/blog"
            className="hidden md:inline-flex items-center gap-2 text-primary text-sm font-semibold hover:gap-3 transition-all duration-200"
          >
            View All Blogs <FiArrowRight size={16} />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latest.map((blog, i) => {
            const catColor = getCatColor(blog.category);
            const catLabel = getCatLabel(blog.category);
            const thumbnail = resolveImageUrl(blog.thumbnail);
            const date = resolveDate(blog);
            const slug = blog.slug || "";
            const authorPhoto = getAuthorPhoto(blog);
            const authorName = getAuthorName(blog);

            return (
              <motion.div
                key={blog._id || blog.id || i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <Link to={`/blog/${slug}`}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3 }}
                    className="bg-card border border-border rounded-2xl overflow-hidden group hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 h-full flex flex-col"
                  >
                    {/* Thumbnail */}
                    <div
                      className="relative overflow-hidden"
                      style={{ aspectRatio: "16/9" }}
                    >
                      <img
                        src={thumbnail}
                        alt={blog.title || ""}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={(e) => {
                          e.target.src = `https://picsum.photos/seed/${blog._id || i}/800/450`;
                        }}
                      />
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
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="text-white font-heading font-bold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {blog.title || ""}
                      </h3>
                      <p className="text-muted text-sm leading-relaxed mb-4 line-clamp-2 flex-1">
                        {blog.excerpt || ""}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-border text-muted text-xs">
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
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link to="/blog" className="btn-outline inline-block">
            View All Blogs
          </Link>
        </div>
      </Container>
    </SectionWrapper>
  );
};

export default LatestBlogs;