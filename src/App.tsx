import React, { useState } from 'react';
import BaiduSearch from './components/BaiduSearch';

function App() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-center p-4 text-sm">
        <div className="flex space-x-4">
          <a href="#" className="text-gray-700 hover:underline">新闻</a>
          <a href="#" className="text-gray-700 hover:underline">hao123</a>
          <a href="#" className="text-gray-700 hover:underline">地图</a>
          <a href="#" className="text-gray-700 hover:underline">贴吧</a>
          <a href="#" className="text-gray-700 hover:underline">视频</a>
          <a href="#" className="text-gray-700 hover:underline">图片</a>
          <a href="#" className="text-gray-700 hover:underline">网盘</a>
        </div>
        <div className="flex space-x-4">
          <a href="#" className="text-gray-700 hover:underline">登录</a>
          <a href="#" className="text-gray-700 hover:underline">设置</a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center px-4">
        <div className="mb-8">
          <img 
            src="https://www.baidu.com/img/PCtm_d9c8750bed0b3c7d089fa7d55720d6cf.png" 
            alt="百度logo" 
            className="h-24"
          />
        </div>
        <BaiduSearch />
        <div className="mt-8 flex space-x-4">
          <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded border border-gray-300">
            百度一下
          </button>
          <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded border border-gray-300">
            我很百科
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 p-4 text-center text-sm text-gray-600">
        <div className="flex justify-center space-x-4 mb-2">
          <a href="#" className="hover:underline">把百度设为主页</a>
          <a href="#" className="hover:underline">关于百度</a>
          <a href="#" className="hover:underline">About Baidu</a>
        </div>
        <div>
          ©2023 Baidu 使用百度前必读 意见反馈 京ICP证030173号 京公网安备11000002000001号 
        </div>
      </footer>
    </div>
  );
}

export default App;