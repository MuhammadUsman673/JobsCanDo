'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import ReactCountryFlag from 'react-country-flag';

export default function PhoneVerification() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [countryCode, setCountryCode] = useState('+92');
  const router = useRouter();

  const countries = [
    { code: '+92', country: 'PK', label: 'Pakistan' },
    { code: '+1', country: 'US', label: 'United States' },
    { code: '+44', country: 'GB', label: 'United Kingdom' },
    { code: '+91', country: 'IN', label: 'India' },
    { code: '+971', country: 'AE', label: 'UAE' },
  ];

  const selected = countries.find((c) => c.code === countryCode);

  const handleContinue = () => {
    if (!phoneNumber) {
      alert('Please enter your phone number');
      return;
    }
    localStorage.setItem('phoneNumber', `${countryCode} ${phoneNumber}`);
    router.push('/verification-code');
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden flex items-center justify-center">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/hero-image.png" 
          alt="Background" 
          fill 
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
      </div>

      {/* Content - Centered on all screens */}
      <div className="relative z-10 w-full flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-xs sm:max-w-sm md:max-w-md bg-white/10 backdrop-blur-xl rounded-xl sm:rounded-2xl shadow-lg sm:shadow-2xl p-6 sm:p-8 mx-auto">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2 sm:mb-3 text-center">
            Add Your Phone
          </h1>
          <p className="text-gray-200 text-xs sm:text-sm text-center mb-6 sm:mb-8">
            Verify your phone number to begin your journey
          </p>

          {/* Phone Input */}
          <label className="block text-white text-xs sm:text-sm font-medium mb-2">
            Phone Number
          </label>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-3">
            {/* Country Select */}
            <div className="relative w-full sm:w-28">
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className="appearance-none bg-white/10 text-white border border-white/30 rounded-lg pl-10 pr-6 py-3 font-medium focus:ring-2 focus:ring-blue-500 cursor-pointer w-full text-sm sm:text-base"
              >
                {countries.map((c) => (
                  <option key={c.code} value={c.code} className="text-black">
                    {c.code}
                  </option>
                ))}
              </select>

              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                <ReactCountryFlag
                  countryCode={selected.country}
                  svg
                  style={{ 
                    width: '20px', 
                    height: '14px', 
                    borderRadius: '3px'
                  }}
                  className="sm:w-[22px] sm:h-[16px]"
                />
              </div>

              <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-white text-xs">
                ▼
              </div>
            </div>

            {/* Phone Number */}
            <input
              type="tel"
              placeholder="Add phone number"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="flex-1 bg-white/10 text-white placeholder-gray-300 border border-white/30 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
            />
          </div>

          {/* Continue Button */}
          <button
            onClick={handleContinue}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg mt-6 sm:mt-7 transition text-sm sm:text-base"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}