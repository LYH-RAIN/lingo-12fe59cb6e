import React, { useState } from 'react';

const BaiduSearch = () => {
  const [searchText, setSearchText] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(`https://www.baidu.com/s?wd=${encodeURIComponent(searchText)}`, '_blank');
  };

  return (
    <form 
      onSubmit={handleSearch}
      className="w-full max-w-2xl mb-4"
    >
      <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
        <input
          type="text"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="flex-grow py-3 px-4 focus:outline-none"
          placeholder="百度一下"
        />
        <button 
          type="submit"
          className="bg-white hover:bg-gray-50 py-2 px-4 border-l border-gray-300"
        >
          <svg 
            className="w-5 h-5 text-gray-600" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>
      </div>
    </form>
  );
};

export default BaiduSearch;