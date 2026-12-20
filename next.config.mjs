/** @type {import('next').NextConfig} */
const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig = {
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  ...(isGithubPages ? { output: "export", trailingSlash: true } : {}),
  basePath: isGithubPages ? process.env.NEXT_PUBLIC_BASE_PATH || "" : "",
  reactStrictMode: true,
  images: { unoptimized: true },
};

export default nextConfig;
