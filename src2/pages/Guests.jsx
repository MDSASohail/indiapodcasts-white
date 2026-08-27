// import { useState } from "react";
// import { motion } from "framer-motion";
// import { useSelector, useDispatch } from "react-redux";
// import { setCategory } from "@store/slices/guestsSlice";
// import { CATEGORIES } from "@utils/constants";
// import { getCategoryColor } from "@utils/helpers";
// import GuestGrid from "@components/guests/GuestGrid";
// import SEOHead from "@components/seo/SEOHead";
// import Container from "@components/ui/Container";

// const Guests = () => {
//   const dispatch = useDispatch();
//   const { filtered, category } = useSelector((state) => state.guests);

//   return (
//     <>
//       <SEOHead
//         title="Guests"
//         description="Meet the incredible guests who have been featured on IndiaPodcasts."
//       />

//       {/* Hero */}
//       <div className="relative bg-darker/60 border-b border-border overflow-hidden">
//         <div className="absolute inset-0 pointer-events-none">
//           <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
//           <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
//         </div>
//         <Container className="py-16 relative z-10">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//           >
//             <span className="text-primary text-sm font-semibold uppercase tracking-widest block mb-3">
//               Our Guests
//             </span>
//             <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-3">
//               Voices That{" "}
//               <span className="gradient-text">Inspire</span>
//             </h1>
//             <p className="text-muted text-lg max-w-xl">
//               Meet the extraordinary individuals who have shared their stories,
//               expertise and insights on IndiaPodcasts.
//             </p>
//           </motion.div>
//         </Container>
//       </div>

//       <Container className="py-14">
//         {/* Category Filter */}
//         <div className="flex items-center gap-2 flex-wrap mb-10">
//           {CATEGORIES.map((cat) => (
//             <motion.button
//               key={cat.id}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => dispatch(setCategory(cat.id))}
//               className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
//               style={
//                 category === cat.id
//                   ? {
//                       backgroundColor:
//                         cat.id === "all"
//                           ? "#F5C518"
//                           : getCategoryColor(cat.id),
//                       color: "#0D0D0D",
//                     }
//                   : {
//                       backgroundColor: "rgba(255,255,255,0.05)",
//                       color: "#9CA3AF",
//                       border: "1px solid rgba(255,255,255,0.08)",
//                     }
//               }
//             >
//               {cat.label}
//             </motion.button>
//           ))}
//         </div>

//         <GuestGrid guests={filtered} />
//       </Container>
//     </>
//   );
// };

// export default Guests;


import { useEffect } from "react";
import { motion } from "framer-motion";
import { useSelector, useDispatch } from "react-redux";
import { setCategory, fetchGuests } from "@store/slices/guestsSlice";
import { CATEGORIES } from "@utils/constants";
import { getCategoryColor } from "@utils/helpers";
import GuestGrid from "@components/guests/GuestGrid";
import SEOHead from "@components/seo/SEOHead";
import Container from "@components/ui/Container";

const Guests = () => {
  const dispatch = useDispatch();
  const { filtered, category, loading } = useSelector((state) => state.guests);

  useEffect(() => {
    dispatch(fetchGuests({ limit: 50 }));
  }, [dispatch]);

  return (
    <>
      <SEOHead
        title="Guests"
        description="Meet the incredible guests who have been featured on IndiaPodcasts."
      />

      <div className="relative bg-darker/60 border-b border-border overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        </div>
        <Container className="py-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest block mb-3">
              Our Guests
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-black text-white mb-3">
              Voices That{" "}
              <span className="gradient-text">Inspire</span>
            </h1>
            <p className="text-muted text-lg max-w-xl">
              Meet the extraordinary individuals who have shared their stories
              on IndiaPodcasts.
            </p>
          </motion.div>
        </Container>
      </div>

      <Container className="py-14">
        <div className="flex items-center gap-2 flex-wrap mb-10">
          {CATEGORIES.map((cat) => (
            <motion.button
              key={cat.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => dispatch(setCategory(cat.id))}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
              style={
                category === cat.id
                  ? {
                      backgroundColor:
                        cat.id === "all"
                          ? "#F5C518"
                          : getCategoryColor(cat.id),
                      color: "#0D0D0D",
                    }
                  : {
                      backgroundColor: "rgba(255,255,255,0.05)",
                      color: "#9CA3AF",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }
              }
            >
              {cat.label}
            </motion.button>
          ))}
        </div>
        <GuestGrid guests={filtered} loading={loading} />
      </Container>
    </>
  );
};

export default Guests;