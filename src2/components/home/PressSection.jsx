
import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";
import SectionWrapper from "@components/ui/SectionWrapper";
import Container from "@components/ui/Container";

const pressItems = [
  {
    outlet: "Moneycontrol",
    logo: "moneycontrol",
    quote:
      "IndiaPodcasts is pioneering independent podcast journalism in India, bringing financial and social conversations to the masses.",
    url: "https://www.moneycontrol.com",
    year: "2022",
  },
  {
    outlet: "Brut. India",
    logo: "Brut.",
    quote:
      "Anku Goyal's IndiaPodcasts is giving a platform to voices that rarely get heard in mainstream media.",
    url: "https://www.brut.media/in",
    year: "2022",
  },
];

const stats = [
  { value: "100+", label: "Episodes Published" },
  { value: "50K+", label: "Monthly Listeners" },
  { value: "6", label: "Podcast Platforms" },
  { value: "4+", label: "Years on Air" },
];

const PressSection = () => {
  return (
    <SectionWrapper>
      <Container>

        {/* =====================================================
            HEADER
        ===================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest block mb-3">
            As Seen On
          </span>

          <h2 className="section-title">
            Press &{" "}
            <span className="gradient-text">
              Recognition
            </span>
          </h2>

          <p className="section-subtitle">
            IndiaPodcasts has been featured in India's leading media outlets
          </p>
        </motion.div>


        {/* =====================================================
            PRESS CARDS
        ===================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">

          {pressItems.map((item, i) => (
            <motion.div
              key={item.outlet}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: i * 0.15,
              }}
              className="
                bg-white
                border border-border
                rounded-2xl
                p-8
                transition-all duration-300
                hover:border-primary/50
                hover:shadow-lg
                hover:-translate-y-1
              "
            >

              {/* =================================================
                  CARD HEADER
              ================================================= */}
              <div className="flex items-center justify-between mb-8">

                {/* Outlet Logo / Name */}
                <div
                  className="
                    bg-white
                    border border-gray-200
                    text-gray-900
                    text-sm
                    font-black
                    px-4
                    py-2
                    rounded-lg
                  "
                >
                  {item.logo}
                </div>


                {/* Year + External Link */}
                <div className="flex items-center gap-3">

                  <span className="text-slate-500 text-sm">
                    {item.year}
                  </span>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Read ${item.outlet} feature`}
                    className="
                      text-slate-500
                      hover:text-primary
                      transition-colors
                    "
                  >
                    <FiExternalLink size={16} />
                  </a>

                </div>

              </div>


              {/* =================================================
                  QUOTE
              ================================================= */}
              <div className="relative">

                {/* Opening quotation mark */}
                <span
                  className="
                    text-primary
                    text-4xl
                    font-black
                    leading-none
                    absolute
                    -top-1
                    left-0
                    opacity-40
                  "
                >
                  “
                </span>


                {/* Quote */}
                <p
                  className="
                    text-slate-600
                    text-base
                    leading-relaxed
                    italic
                    pl-7
                    pr-3
                  "
                >
                  {item.quote}
                </p>


                {/* Closing quotation mark */}
                <span
                  className="
                    text-primary
                    text-4xl
                    font-black
                    leading-none
                    opacity-40
                    block
                    mt-2
                    ml-1
                  "
                >
                  ”
                </span>

              </div>


              {/* =================================================
                  SOURCE
              ================================================= */}
              <div className="mt-6 pt-5 border-t border-gray-100">

                <p className="text-slate-500 text-sm">
                  —{" "}
                  <span className="text-slate-700 font-medium">
                    {item.outlet}
                  </span>
                </p>

              </div>

            </motion.div>
          ))}

        </div>


        {/* =====================================================
            STATS ROW
        ===================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >

          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: i * 0.08,
              }}
              className="
                bg-white
                border border-border
                rounded-2xl
                p-6
                text-center
                transition-all duration-300
                hover:border-primary/40
                hover:shadow-md
              "
            >

              {/* Stat Number */}
              <p
                className="
                  text-primary
                  font-heading
                  font-black
                  text-3xl
                  md:text-4xl
                  mb-1
                "
              >
                {stat.value}
              </p>


              {/* Stat Label */}
              <p className="text-slate-500 text-sm">
                {stat.label}
              </p>

            </motion.div>
          ))}

        </motion.div>

      </Container>
    </SectionWrapper>
  );
};

export default PressSection;

