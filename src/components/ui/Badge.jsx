const Badge = ({ children, variant = "primary", className = "" }) => {
  const variants = {
    primary: "bg-primary/20 text-primary",
    dark: "bg-card text-muted",
    success: "bg-green-500/20 text-green-400",
    danger: "bg-red-500/20 text-red-400",
  };

  return (
    <span
      className={`inline-block text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;