import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FiSearch, FiX } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { performSearch } from "@store/slices/searchSlice";

const SearchBar = () => {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const q = searchParams.get("q");
    if (q) {
      setQuery(q);
      dispatch(performSearch(q));
    }
  }, [searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      dispatch(performSearch(query.trim()));
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  const handleClear = () => {
    setQuery("");
    navigate("/search");
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="relative flex items-center">
        <FiSearch
          size={20}
          className="absolute left-5 text-muted pointer-events-none"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search episodes, videos, blogs..."
          className="w-full bg-card border border-border rounded-full pl-12 pr-32 py-4 text-white placeholder-muted focus:outline-none focus:border-primary text-base transition-colors"
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-24 text-muted hover:text-white transition-colors p-1"
          >
            <FiX size={18} />
          </button>
        )}
        <motion.button
          whileTap={{ scale: 0.97 }}
          type="submit"
          className="absolute right-2 bg-primary text-dark font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-yellow-400 transition-all"
        >
          Search
        </motion.button>
      </div>
    </form>
  );
};

export default SearchBar;