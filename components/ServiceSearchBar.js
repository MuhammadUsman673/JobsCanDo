// components/ServiceSearchBar.js
'use client';

import { useState } from 'react';

export default function ServiceSearchBar() {
  const [searchQuery, setSearchQuery] = useState('');

  const services = [
    'Event Cattering',
    'Ac Installation',
    'Carpentry',
    'Painting & decorating',
    'Languages',
    'Home Salon',
    'Massage',
    'Gym Trainer',
    'Construction'
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
    // Add your search logic here
    // Example: router.push(`/search?q=${searchQuery}`);
  };

  const handleServiceClick = (service) => {
    console.log('Selected service:', service);
    // Add your service selection logic here
    // Example: router.push(`/services/${service.toLowerCase().replace(/\s+/g, '-')}`);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
      {/* Search Bar */}
      <div className="relative flex flex-col sm:flex-row items-center bg-white rounded-full sm:rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.08)] mb-8 sm:mb-10 border border-gray-100">
        <div className="flex items-center w-full sm:w-auto sm:flex-1 pl-6 sm:pl-8 py-4 sm:py-6">
          <svg 
            className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-gray-400 mr-3 sm:mr-4 flex-shrink-0" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2.5} 
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
            />
          </svg>
          <input
            type="text"
            placeholder="Search anything...."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleSearch(e);
              }
            }}
            className="flex-1 outline-none text-gray-600 placeholder-gray-400 text-base sm:text-lg lg:text-xl font-light w-full"
          />
        </div>
        <button
          type="button"
          onClick={handleSearch}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 sm:px-10 lg:px-12 py-3 sm:py-4 lg:py-5 w-full sm:w-auto sm:mr-2 rounded-full sm:rounded-r-full sm:rounded-l-none font-medium transition-all duration-300 shadow-md hover:shadow-lg text-base sm:text-lg mt-2 sm:mt-0"
        >
          Search
        </button>
      </div>

      {/* Service Tags */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 lg:gap-4">
        {services.map((service, index) => (
          <button
            key={index}
            onClick={() => handleServiceClick(service)}
            className="px-4 sm:px-5 lg:px-7 py-2 sm:py-2.5 lg:py-3.5 bg-blue-50 text-blue-600 rounded-full text-sm sm:text-base font-medium hover:bg-blue-100 transition-all duration-300 hover:shadow-sm whitespace-nowrap"
          >
            {service}
          </button>
        ))}
      </div>
    </div>
  );
}