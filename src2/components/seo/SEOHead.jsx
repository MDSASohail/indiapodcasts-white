import { Helmet } from "react-helmet-async";
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION } from "@utils/constants";

const SEOHead = ({
  title,
  description = SITE_DESCRIPTION,
  image = "/og-image.jpg",
  url = SITE_URL,
  type = "website",
}) => {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;

  return (
    <Helmet>
      {/* Basic */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:site" content="@indiapodcasts" />

      {/* Extra SEO */}
      <meta name="author" content="Anku Goyal" />
      <meta
        name="keywords"
        content="India Podcasts, IndiaPodcasts, Anku Goyal, Indian podcast, finance podcast, health podcast, politics podcast, entertainment podcast"
      />
    </Helmet>
  );
};

export default SEOHead;