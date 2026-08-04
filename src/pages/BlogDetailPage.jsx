// import { useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { useDispatch } from "react-redux";
// import { setSelected, clearSelected } from "@store/slices/blogsSlice";
// import { blogs } from "@data/blogs";
// import BlogDetail from "@components/blog/BlogDetail";
// import SEOHead from "@components/seo/SEOHead";

// const BlogDetailPage = () => {
//   const { slug } = useParams();
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const blog = blogs.find((b) => b.slug === slug);

//   useEffect(() => {
//     if (blog) {
//       dispatch(setSelected(blog));
//     } else {
//       navigate("/blog");
//     }
//     return () => dispatch(clearSelected());
//   }, [slug]);

//   if (!blog) return null;

//   return (
//     <>
//       <SEOHead
//         title={blog.title}
//         description={blog.excerpt}
//         image={blog.thumbnail}
//       />
//       <BlogDetail blog={blog} />
//     </>
//   );
// };

// export default BlogDetailPage;


import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchBlogBySlug, clearSelected } from "@store/slices/blogsSlice";
import BlogDetail from "@components/blog/BlogDetail";
import SEOHead from "@components/seo/SEOHead";
import Spinner from "@components/ui/Spinner";

const BlogDetailPage = () => {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selected, selectedLoading, error } = useSelector(
    (state) => state.blogs
  );

  useEffect(() => {
    dispatch(fetchBlogBySlug(slug));
    return () => dispatch(clearSelected());
  }, [slug, dispatch]);

  useEffect(() => {
    if (error) navigate("/blog");
  }, [error]);

  if (selectedLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!selected) return null;

  return (
    <>
      <SEOHead
        title={selected.title}
        description={selected.excerpt}
        image={selected.thumbnail?.url}
      />
      <BlogDetail blog={selected} />
    </>
  );
};

export default BlogDetailPage;