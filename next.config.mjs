/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build to plain HTML/CSS/JS in /out so it can be hosted anywhere
  // (Vercel, Netlify, GitHub Pages) for free.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};
export default nextConfig;
