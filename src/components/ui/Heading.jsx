const Heading = ({
  children,
  level = 2,
  gradient = false,
  className = "",
}) => {
  const Tag = `h${level}`;

  const sizes = {
    1: "text-4xl md:text-5xl lg:text-6xl",
    2: "text-3xl md:text-4xl lg:text-5xl",
    3: "text-2xl md:text-3xl",
    4: "text-xl md:text-2xl",
    5: "text-lg md:text-xl",
    6: "text-base md:text-lg",
  };

  return (
    <Tag
      className={`font-heading font-bold ${sizes[level]} ${
        gradient
          ? "bg-gradient-to-r from-primary to-yellow-300 bg-clip-text text-transparent"
          : "text-white"
      } ${className}`}
    >
      {children}
    </Tag>
  );
};

export default Heading;