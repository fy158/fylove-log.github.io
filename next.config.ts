import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  // 允许跨域 HMR（开发环境）
  allowedDevOrigins: [
    'localhost',
    '127.0.0.1',
    '*.localhost',
    '*.remote-agent.svc.cluster.local',
    '*.agent-sandbox-bj-d1-gw.trae.cn',
    '*.agent-sandbox-bj-d2-gw.trae.cn',
    '*.trae.cn',
    '*',
  ],
};

export default nextConfig;
