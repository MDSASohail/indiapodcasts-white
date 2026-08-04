const Text = ({
  children,
  size = "base",
  muted = false,
  className = "",
}) => {
  const sizes = {
    sm: "text-sm",
    base: "text-base",
    lg: "text-lg",
    xl: "text-xl",
  };

  return (
    <p
      className={`${sizes[size]} ${
        muted ? "text-muted" : "text-gray-300"
      } leading-relaxed ${className}`}
    >
      {children}
    </p>
  );
};

export default Text;