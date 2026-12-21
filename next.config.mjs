// On GitHub Pages the site lives in a sub-folder
// (cjc2334.github.io/caroline-caplan-portfolio). The deploy workflow sets
// NEXT_PUBLIC_BASE_PATH to that folder; locally it's empty, so `npm run dev`
// still serves the site at http://localhost:3000.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build to plain HTML/CSS/JS in /out so it can be hosted anywhere.
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
};
export default nextConfig;
