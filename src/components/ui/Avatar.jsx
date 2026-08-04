const Avatar = ({ src, alt = "", size = "md", className = "" }) => {
  const sizes = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
    xl: "w-24 h-24",
    "2xl": "w-32 h-32",
  };

  return (
    <div
      className={`${sizes[size]} rounded-full overflow-hidden border-2 border-primary/30 flex-shrink-0 ${className}`}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        onError={(e) => {
          e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(alt)}&background=F5C518&color=0D0D0D`;
        }}
      />
    </div>
  );
};

export default Avatar;