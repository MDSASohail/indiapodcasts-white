import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMessageCircle, FiSend, FiThumbsUp } from "react-icons/fi";
import { formatDate } from "@utils/helpers";
import Avatar from "@components/ui/Avatar";
import Input from "@components/ui/Input";
import Textarea from "@components/ui/Textarea";
import Button from "@components/ui/Button";
import toast from "react-hot-toast";
import api from "@utils/api";

// Dummy comments
const dummyComments = [
  {
    id: "1",
    name: "Pradeep Kumar",
    avatar: "https://randomuser.me/api/portraits/men/11.jpg",
    content:
      "Really insightful article! This is exactly what I needed to understand the topic better.",
    date: "2024-03-13",
    likes: 12,
    liked: false,
  },
  {
    id: "2",
    name: "Sunita Verma",
    avatar: "https://randomuser.me/api/portraits/women/21.jpg",
    content:
      "Anku always brings such clarity to complex subjects. Looking forward to the podcast episode on this!",
    date: "2024-03-12",
    likes: 8,
    liked: false,
  },
  {
    id: "3",
    name: "Rohit Mehta",
    avatar: "https://randomuser.me/api/portraits/men/33.jpg",
    content:
      "Great read. Would love to see a follow-up post with more data and examples.",
    date: "2024-03-11",
    likes: 5,
    liked: false,
  },
];

const CommentSection = ({ blogId }) => {
  const [comments, setComments] = useState(dummyComments);
  const [form, setForm] = useState({ name: "", email: "", content: "" });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await api.get(`/comments?contentId=${blogId}&contentType=blog`);
        setComments(res.data.data.map(c => ({ ...c, liked: false })));
      } catch (err) {
        console.error("Failed to fetch comments", err);
      }
    };
    if (blogId) fetchComments();
  }, [blogId]);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      errs.email = "Enter a valid email";
    if (!form.content.trim()) errs.content = "Comment cannot be empty";
    return errs;
  };



  // Replace handleSubmit
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    try {
      const res = await api.post("/comments", {
        name: form.name,
        email: form.email,
        content: form.content,
        contentType: "blog",
        contentId: blogId,
        contentModel: "Blog",
      });
      const newComment = {
        ...res.data.data,
        liked: false,
      };
      setComments([newComment, ...comments]);
      setForm({ name: "", email: "", content: "" });
      setErrors({});
      toast.success("Comment submitted for review!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to post comment");
    } finally {
      setLoading(false);
    }
  };

  // Replace handleLike
  const handleLike = async (id) => {
    try {
      await api.put(`/comments/${id}/like`);
      setComments(
        comments.map((c) =>
          c.id === id || c._id === id
            ? { ...c, likes: c.liked ? c.likes - 1 : c.likes + 1, liked: !c.liked }
            : c
        )
      );
    } catch (err) {
      console.error("Like failed", err);
    }
  };

  return (
    <div className="mt-12">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <FiMessageCircle size={24} className="text-primary" />
        <h3 className="text-white font-heading font-bold text-2xl">
          Comments{" "}
          <span className="text-primary">({comments.length})</span>
        </h3>
      </div>

      {/* Comment Form */}
      <div className="bg-card border border-border rounded-2xl p-6 mb-10">
        <h4 className="text-white font-semibold text-base mb-5">
          Leave a Comment
        </h4>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Your Name"
              name="name"
              placeholder="Rahul Sharma"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              error={errors.name}
              required
            />
            <Input
              label="Your Email"
              name="email"
              type="email"
              placeholder="rahul@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              error={errors.email}
              required
            />
          </div>
          <Textarea
            label="Your Comment"
            name="content"
            placeholder="Share your thoughts..."
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            error={errors.content}
            rows={4}
            required
          />
          <div className="flex justify-end">
            <Button
              type="submit"
              variant="primary"
              disabled={loading}
              className="gap-2"
            >
              {loading ? "Posting..." : "Post Comment"}
              {!loading && <FiSend size={15} />}
            </Button>
          </div>
        </form>
      </div>

      {/* Comments List */}
      <div className="flex flex-col gap-5">
        <AnimatePresence>
          {comments.map((comment) => (
            <motion.div
              key={comment.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-card border border-border rounded-2xl p-6"
            >
              <div className="flex items-start gap-4">
                <Avatar
                  src={comment.avatar}
                  alt={comment.name}
                  size="md"
                  className="flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white font-semibold text-sm">
                      {comment.name}
                    </span>
                    <span className="text-muted text-xs">
                      {formatDate(comment.date)}
                    </span>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-3">
                    {comment.content}
                  </p>
                  <button
                    onClick={() => handleLike(comment.id)}
                    className={`flex items-center gap-1.5 text-xs transition-colors ${comment.liked
                      ? "text-primary"
                      : "text-muted hover:text-primary"
                      }`}
                  >
                    <FiThumbsUp size={13} />
                    <span>{comment.likes} likes</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CommentSection;