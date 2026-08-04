import { useState } from "react";
import { motion } from "framer-motion";
import { FiSend } from "react-icons/fi";
import Input from "@components/ui/Input";
import Textarea from "@components/ui/Textarea";
import Select from "@components/ui/Select";
import Button from "@components/ui/Button";
import toast from "react-hot-toast";

import api from "@utils/api";

const ContactForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const subjectOptions = [
    { value: "", label: "Select a subject" },
    { value: "general", label: "General Enquiry" },
    { value: "collaboration", label: "Collaboration" },
    { value: "advertising", label: "Advertising" },
    { value: "feedback", label: "Feedback" },
    { value: "other", label: "Other" },
  ];

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      errs.email = "Enter a valid email";
    if (!form.subject) errs.subject = "Please select a subject";
    if (!form.message.trim()) errs.message = "Message is required";
    else if (form.message.trim().length < 20)
      errs.message = "Message must be at least 20 characters";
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
  //   // Will connect to API later
  //   setTimeout(() => {
  //     toast.success("Message sent! We'll get back to you soon.");
  //     setForm({ name: "", email: "", phone: "", subject: "", message: "" });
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
    await api.post("/contact", form);
    toast.success("Message sent! We'll get back to you soon.");
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    setErrors({});
  } catch (err) {
    toast.error(err.response?.data?.message || "Failed to send message");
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
      transition={{ duration: 0.5 }}
      className="bg-card border border-border rounded-2xl p-8"
    >
      <h3 className="text-white font-heading font-bold text-xl mb-6">
        Send Us a Message
      </h3>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Input
            label="Your Name"
            name="name"
            placeholder="Rahul Sharma"
            value={form.name}
            onChange={handleChange("name")}
            error={errors.name}
            required
          />
          <Input
            label="Email Address"
            name="email"
            type="email"
            placeholder="rahul@example.com"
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
          <Select
            label="Subject"
            name="subject"
            options={subjectOptions}
            value={form.subject}
            onChange={handleChange("subject")}
            error={errors.subject}
            required
          />
        </div>
        <Textarea
          label="Your Message"
          name="message"
          placeholder="Tell us what's on your mind..."
          value={form.message}
          onChange={handleChange("message")}
          error={errors.message}
          rows={5}
          required
        />
        <div className="flex justify-end">
          <Button
            type="submit"
            variant="primary"
            disabled={loading}
            className="gap-2 min-w-[160px]"
          >
            {loading ? "Sending..." : "Send Message"}
            {!loading && <FiSend size={15} />}
          </Button>
        </div>
      </form>
    </motion.div>
  );
};

export default ContactForm;