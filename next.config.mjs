/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/PiggyBank_Site",
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: "/PiggyBank_Site",
  },
};

export default nextConfig;
