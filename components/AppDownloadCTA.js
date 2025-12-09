'use client';

import Image from 'next/image';

export default function AppDownloadCTA() {
  const handleGooglePlay = () => {
    console.log('Navigate to Google Play Store');
    // Add your Google Play Store link here
    // window.open('YOUR_GOOGLE_PLAY_URL', '_blank');
  };

  const handleAppStore = () => {
    console.log('Navigate to App Store');
    // Add your App Store link here
    // window.open('YOUR_APP_STORE_URL', '_blank');
  };

  return (
    <section className="relative w-full py-20 px-6 md:px-12 lg:px-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/CTA.png"
          alt="Background"
          fill
          className="object-cover"
          quality={90}
        />
        {/* Blue overlay */}
        <div className="absolute inset-0 bg-blue-500 opacity-80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Main Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Ready to Simplify Your Life?
        </h2>

        {/* Subtitle */}
        <p className="text-white text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
          Join thousands of users who have already discovered the convenience of having all essential services in one powerful platform.
        </p>

        {/* App Store Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <button 
            onClick={handleGooglePlay}
            className="bg-black hover:bg-gray-900 transition-all duration-300 rounded-lg overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <div className="flex items-center px-6 py-3">
              {/* Google Play Icon - Official Multicolor */}
              <svg className="w-8 h-8 mr-3" viewBox="0 0 24 24">
                <defs>
                  <linearGradient id="playGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#00D7FE'}} />
                    <stop offset="100%" style={{stopColor: '#0099CC'}} />
                  </linearGradient>
                  <linearGradient id="playGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{stopColor: '#FFD900'}} />
                    <stop offset="100%" style={{stopColor: '#FF9500'}} />
                  </linearGradient>
                  <linearGradient id="playGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#FF473D'}} />
                    <stop offset="100%" style={{stopColor: '#DC0024'}} />
                  </linearGradient>
                  <linearGradient id="playGradient4" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#00F076'}} />
                    <stop offset="100%" style={{stopColor: '#00C753'}} />
                  </linearGradient>
                </defs>
                <path fill="url(#playGradient1)" d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5Z" />
                <path fill="url(#playGradient2)" d="M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12Z" />
                <path fill="url(#playGradient3)" d="M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81Z" />
                <path fill="url(#playGradient4)" d="M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
              </svg>
              <div className="text-left">
                <div className="text-xs text-gray-300">GET IT ON</div>
                <div className="text-xl font-semibold text-white">Google Play</div>
              </div>
            </div>
          </button>

          <button 
            onClick={handleAppStore}
            className="bg-black hover:bg-gray-900 transition-all duration-300 rounded-lg overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <div className="flex items-center px-6 py-3">
              {/* App Store Icon - Official White Color */}
              <svg className="w-8 h-8 mr-3" viewBox="0 0 24 24" fill="#FFFFFF">
                <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z" />
              </svg>
              <div className="text-left">
                <div className="text-xs text-gray-300">Download on the</div>
                <div className="text-xl font-semibold text-white">App Store</div>
              </div>
            </div>
          </button>
        </div>

        {/* Stats */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-16">
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-1">100K+</div>
            <div className="text-white text-sm opacity-80">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-1">500K+</div>
            <div className="text-white text-sm opacity-80">Services Delivered</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-1">4.8/5</div>
            <div className="text-white text-sm opacity-80">Average Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}