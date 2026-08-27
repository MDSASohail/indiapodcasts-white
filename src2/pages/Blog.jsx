// import { useDispatch, useSelector } from "react-redux";
// import { motion } from "framer-motion";
// import { setCategory, setSortBy } from "@store/slices/blogsSlice";
// import BlogGrid from "@components/blog/BlogGrid";
// import BlogFilter from "@components/blog/BlogFilter";
// import SEOHead from "@components/seo/SEOHead";
// import Container from "@components/ui/Container";

// const Blog = () => {
//   const dispatch = useDispatch();
//   const { filtered, category, sortBy } = useSelector((state) => state.blogs);

//   return (
//     <>
//       <SEOHead
//         title="Blog"
//         description="Read the latest blogs from IndiaPodcasts covering Finance, Health, Politics and Entertainment."
//       />

//       {/* Page Hero */}
//       <div className="relative bg-darker/60 border-b border-border overflow-hidden">
//         <div className="absolute inset-0 pointer-events-none">
//           <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
//           <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
//         </div>
//         <Container className="py-16 relative z-10">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//           >
//             <span className="text-primary text-sm font-semibold uppercase tracking-widest block mb-3">
//               Our Blog
//             </span>
//             <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-3">
//               Stories &{" "}
//               <span className="gradient-text">Insights</span>
//             </h1>
//             <p className="text-muted text-lg max-w-xl">
//               Deep dives, analysis and perspectives from the IndiaPodcasts team.
//             </p>
//           </motion.div>
//         </Container>
//       </div>

//       {/* Blog Content */}
//       <Container className="py-14">
//         <BlogFilter
//           category={category}
//           sortBy={sortBy}
//           onCategoryChange={(cat) => dispatch(setCategory(cat))}
//           onSortChange={(sort) => dispatch(setSortBy(sort))}
//         />
//         <BlogGrid blogs={filtered} />
//       </Container>
//     </>
//   );
// };

// export default Blog;


import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import {
  setCategory,
  setSortBy,
  fetchBlogs,
} from "@store/slices/blogsSlice";
import BlogGrid from "@components/blog/BlogGrid";
import BlogFilter from "@components/blog/BlogFilter";
import SEOHead from "@components/seo/SEOHead";
import Container from "@components/ui/Container";

const Blog = () => {
  const dispatch = useDispatch();
  const { filtered, category, sortBy, loading } = useSelector(
    (state) => state.blogs
  );

  useEffect(() => {
    dispatch(fetchBlogs({ limit: 50 }));
  }, [dispatch]);

  return (
    <>
      <SEOHead
        title="Blog"
        description="Read the latest blogs from IndiaPodcasts."
      />

      <div className="relative bg-darker/60 border-b border-border overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        </div>
        <Container className="py-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest block mb-3">
              Our Blog
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-3">
              Stories &{" "}
              <span className="gradient-text">Insights</span>
            </h1>
            <p className="text-muted text-lg max-w-xl">
              Deep dives, analysis and perspectives from the IndiaPodcasts team.
            </p>
          </motion.div>
        </Container>
      </div>

      <Container className="py-14">
        <BlogFilter
          category={category}
          sortBy={sortBy}
          onCategoryChange={(cat) => dispatch(setCategory(cat))}
          onSortChange={(sort) => dispatch(setSortBy(sort))}
        />
        <BlogGrid blogs={filtered} loading={loading} />
      </Container>
    </>
  );
};

export default Blog;