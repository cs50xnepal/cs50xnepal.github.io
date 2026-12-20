const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const images = {
  brand: {
    logo: `${basePath}/images/brand/logo-mark.svg`, // used in the site header and footer
  },
  hero: {
    main: `${basePath}/images/hero/cs50-nepal-hero.png`,
    about: `${basePath}/images/hero/cs50-duck.png`,
  },
  og: `${basePath}/images/og/og-cover.png`,
};
