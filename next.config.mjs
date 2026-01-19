/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/dashboard", // Change this to your subdirectory name or remove if root
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
