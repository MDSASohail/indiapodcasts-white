const Select = ({
  label,
  name,
  options = [],
  value,
  onChange,
  error = "",
  required = false,
  className = "",
}) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label htmlFor={name} className="text-sm font-medium text-gray-300">
          {label}
          {required && <span className="text-primary ml-1">*</span>}
        </label>
      )}
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className={`w-full bg-card border border-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors duration-200 ${
          error ? "border-red-500" : ""
        } ${className}`}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default Select;