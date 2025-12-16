import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 配置允许加载腾讯云 COS 的图片
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.myqcloud.com", // 允许所有腾讯云 COS 子域名
      },
    ],
  },
};

export default nextConfig;