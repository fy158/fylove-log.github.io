/**
 * AI 地图助手页面
 * 嵌入 AI 地图助手应用
 * 线上环境提示后端不可用
 */

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';
import MusicPlayer from '@/components/MusicPlayer';
import MouseFollower from '@/components/MouseFollower';

export default function AIMapPage() {
  const [isDark, setIsDark] = useState(false);
  const [isLocal, setIsLocal] = useState(true);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    setIsDark(document.documentElement.classList.contains('dark'));
    return () => observer.disconnect();
  }, []);

  // 检测是否为本地开发环境
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hostname = window.location.hostname;
      setIsLocal(hostname === 'localhost' || hostname === '127.0.0.1');
    }
  }, []);

  return (
    <main className={`min-h-screen ${isDark ? 'bg-[#0a0e27]' : 'bg-gray-50'}`}>
      <MouseFollower />
      <ThemeToggle />
      <MusicPlayer />

      {/* 顶部导航 */}
      <header className={`sticky top-0 z-50 backdrop-blur-xl border-b transition-colors duration-500 ${
        isDark ? 'bg-[#0a0e27]/80 border-white/10' : 'bg-white/80 border-purple-100'
      }`}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/ai-generated" className={`flex items-center gap-2 transition-colors ${
            isDark ? 'text-purple-400 hover:text-purple-300' : 'text-purple-600 hover:text-purple-500'
          }`}>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>返回 AI 创意工坊</span>
          </Link>
          <h1 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-800'}`}>
            🤖 AI 地图助手
          </h1>
          <div className="w-24" />
        </div>
      </header>

      {isLocal ? (
        /* 本地环境：正常显示 iframe */
        <div className="h-[calc(100vh-64px)]">
          <iframe
            src="/ai-map/index.html"
            className="w-full h-full border-0"
            title="AI 地图助手"
            allow="geolocation"
          />
        </div>
      ) : (
        /* 线上环境：提示后端不可用 */
        <div className="flex items-center justify-center h-[calc(100vh-64px)]">
          <div className={`text-center max-w-md mx-auto p-8 rounded-3xl ${
            isDark ? 'bg-white/5 border border-white/10' : 'bg-white border border-gray-100 shadow-lg'
          }`}>
            <div className="text-6xl mb-6">🗺️</div>
            <h2 className={`text-2xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-800'}`}>
              AI 地图助手
            </h2>
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm mb-4 ${
              isDark ? 'bg-yellow-500/10 text-yellow-400' : 'bg-yellow-50 text-yellow-600'
            }`}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <span>功能维护中</span>
            </div>
            <p className={`mb-6 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              AI 地图助手需要后端服务支持，目前仅在本地环境可用。
              <br />
              请在本地运行 <code className={`px-2 py-1 rounded text-sm ${isDark ? 'bg-white/10' : 'bg-gray-100'}`}>npm run dev</code> 后访问此页面。
            </p>
            <Link
              href="/ai-generated"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium hover:scale-105 transition-transform"
            >
              <span>返回 AI 创意工坊</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
