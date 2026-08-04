import { useState } from "react";
import { motion } from "framer-motion";
import { FiMic, FiSend } from "react-icons/fi";
import Input from "@components/ui/Input";
import Textarea from "@components/ui/Textarea";
import Select from "@components/ui/Select";
import Button from "@components/ui/Button";
import toast from "react-hot-toast";
import api from "@utils/api";

const GuestPitchForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    designation: "",
    organization: "",
    category: "",
    topic: "",
    bio: "",
    socialLinks: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const categoryOptions = [
    { value: "", label: "Select a category" },
    { value: "health-lifestyle", label: "Health & Lifestyle" },
    { value: "finance", label: "Finance" },
    { value: "politics", label: "Politics" },
    { value: "art-entertainment", label: "Art & Entertainment" },
  ];

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      errs.email = "Enter a valid email";
    if (!form.designation.trim()) errs.designation = "Designation is required";
    if (!form.category) errs.category = "Please select a category";
    if (!form.topic.trim()) errs.topic = "Topic is required";
    if (!form.bio.trim()) errs.bio = "Bio is required";
    else if (form.bio.trim().length < 50)
      errs.bio = "Bio must be at least 50 characters";
    return errs;
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   const errs = validate();
  //   if (Object.keys(errs).length > 0) {
  //     setErrors(errs);
  //     return;
  //   }
  //   setLoading(true);
  //   setTimeout(() => {
  //     toast.success("Pitch submitted! We'll review and get back to you.");
  //     setForm({
  //       name: "",
  //       email: "",
  //       phone: "",
  //       designation: "",
  //       organization: "",
  //       category: "",
  //       topic: "",
  //       bio: "",
  //       socialLinks: "",
  //     });
  //     setErrors({});
  //     setLoading(false);
  //   }, 1000);
  // };


  const handleSubmit = async (e) => {
  e.preventDefault();
  const errs = validate();
  if (Object.keys(errs).length > 0) {
    setErrors(errs);
    return;
  }
  setLoading(true);
  try {
    await api.post("/pitch", form);
    toast.success("Pitch submitted! We'll review and get back to you.");
    setForm({
      name: "", email: "", phone: "", designation: "",
      organization: "", category: "", topic: "", bio: "", socialLinks: "",
    });
    setErrors({});
  } catch (err) {
    toast.error(err.response?.data?.message || "Failed to submit pitch");
  } finally {
    setLoading(false);
  }
};
  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    if (errors[field]) setErrors({ ...errors, [field]: "" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-card border border-border rounded-2xl p-8"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center">
          <FiMic size={18} className="text-primary" />
        </div>
        <div>
          <h3 className="text-white font-heading font-bold text-xl">
            Pitch to be a Guest
          </h3>
          <p className="text-muted text-xs">
            Share your story with India
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Input
            label="Full Name"
            name="name"
            placeholder="Dr. Priya Sharma"
            value={form.name}
            onChange={handleChange("name")}
            error={errors.name}
            required
          />
          <Input
            label="Email Address"
            name="email"
            type="email"
            placeholder="priya@example.com"
            value={form.email}
            onChange={handleChange("email")}
            error={errors.email}
            required
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Input
            label="Phone (Optional)"
            name="phone"
            type="tel"
            placeholder="+91 98765 43210"
            value={form.phone}
            onChange={handleChange("phone")}
          />
          <Input
            label="Designation"
            name="designation"
            placeholder="CEO, Author, Journalist..."
            value={form.designation}
            onChange={handleChange("designation")}
            error={errors.designation}
            required
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Input
            label="Organization (Optional)"
            name="organization"
            placeholder="Company or Institution"
            value={form.organization}
            onChange={handleChange("organization")}
          />
          <Select
            label="Category"
            name="category"
            options={categoryOptions}
            value={form.category}
            onChange={handleChange("category")}
            error={errors.category}
            required
          />
        </div>
        <Input
          label="Proposed Topic"
          name="topic"
          placeholder="What would you like to talk about?"
          value={form.topic}
          onChange={handleChange("topic")}
          error={errors.topic}
          required
        />
        <Textarea
          label="Your Bio"
          name="bio"
          placeholder="Tell us about yourself, your work and why you'd be a great guest..."
          value={form.bio}
          onChange={handleChange("bio")}
          error={errors.bio}
          rows={4}
          required
        />
        <Input
          label="Social Media Links (Optional)"
          name="socialLinks"
          placeholder="LinkedIn, Twitter, Instagram URLs"
          value={form.socialLinks}
          onChange={handleChange("socialLinks")}
        />
        <div className="flex justify-end">
          <Button
            type="submit"
            variant="primary"
            disabled={loading}
            className="gap-2 min-w-[160px]"
          >
            {loading ? "Submitting..." : "Submit Pitch"}
            {!loading && <FiSend size={15} />}
          </Button>
        </div>
      </form>
    </motion.div>
  );
};

export default GuestPitchForm;