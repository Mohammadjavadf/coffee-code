import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'Coffee Code';
const BASE_URL = 'https://coffeecode.ir'; // بعداً با دامنه واقعی عوض کن

export default function SEO({ 
  title, 
  description, 
  path = '', 
  type = 'website',
  image = `${BASE_URL}/og-image.jpg`
}) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | طراحی سایت، وردپرس و سئو`;
  const canonical = `${BASE_URL}${path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      
      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={SITE_NAME} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
}