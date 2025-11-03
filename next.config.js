/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      "example.com",
    ],
    unoptimized: true, // thêm dòng này để tắt tính năng tối ưu ảnh
  },
};

module.exports = nextConfig;
