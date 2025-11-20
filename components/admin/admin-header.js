'use client';

import React, { useState } from 'react';
import { Search } from 'lucide-react';

function SearchBar() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="relative">
      <Search className="w-5 h-16 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search for anything..."
        className="pl-10 pr-4 py-2 w-80 border text-[#626262] border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-black focus:border-transparent text-sm"
      />
    </div>
  );
}

function ProfileAvatar() {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="w-10 h-10 rounded-full bg-black flex items-center justify-center hover:ring-2 hover:ring-purple-300 transition-all"
      >
        <span className="text-white font-medium text-sm">JD</span>
      </button>
      
      {showDropdown && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setShowDropdown(false)}
          />
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-20">
            <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
              Profile
            </button>
            <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50">
              Settings
            </button>
            <hr className="my-2 border-gray-200" />
            <button className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-50">
              Logout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default function AdminHeader({ title = "Dashboard" }) {
  return (
    <div className="h-20 bg-white border-b border-gray-200 fixed top-0 right-0 left-64 z-10">
      <div className="h-full px-8 flex items-center justify-between">
        <h2 className="text-xl text-gray-900">{title}</h2>
        
        <div className="flex items-center gap-4">
          <SearchBar />
          <ProfileAvatar />
        </div>
      </div>
    </div>
  );
}