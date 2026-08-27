export const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export const truncateText = (text, maxLength = 120) => {
  if (!text) return "";
  return text.length > maxLength
    ? text.substring(0, maxLength) + "..."
    : text;
};

export const generateSlug = (text) => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
};

export const getCategoryLabel = (id) => {
  const map = {
    "health-lifestyle": "Health & Lifestyle",
    finance: "Finance",
    politics: "Politics",
    "art-entertainment": "Art & Entertainment",
    all: "All",
  };
  return map[id] || id;
};

export const getCategoryColor = (id) => {
  const map = {
    "health-lifestyle": "#10B981",
    finance: "#F5C518",
    politics: "#EF4444",
    "art-entertainment": "#8B5CF6",
  };
  return map[id] || "#F5C518";
};

export const getPlatformConfig = (platform) => {
  const map = {
    youtube: {
      label: "YouTube",
      color: "#FF0000",
      bg: "rgba(255,0,0,0.15)",
      border: "rgba(255,0,0,0.3)",
    },
    instagram: {
      label: "Instagram",
      color: "#E1306C",
      bg: "rgba(225,48,108,0.15)",
      border: "rgba(225,48,108,0.3)",
    },
    facebook: {
      label: "Facebook",
      color: "#1877F2",
      bg: "rgba(24,119,242,0.15)",
      border: "rgba(24,119,242,0.3)",
    },
    twitter: {
      label: "X (Twitter)",
      color: "#1DA1F2",
      bg: "rgba(29,161,242,0.15)",
      border: "rgba(29,161,242,0.3)",
    },
  };
  return map[platform] || map.youtube;
};