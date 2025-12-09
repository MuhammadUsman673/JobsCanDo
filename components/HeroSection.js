// components/HeroSection.js
'use client';

import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative w-full h-[calc(100vh-96px)] min-h-[600px] overflow-hidden">
      {/* Background Image - Replace '/hero-image.jpg' with your image path */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-image.png"
          alt="Professional workers"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        {/* Blue overlay */}
        <div className="absolute inset-0 bg-blue-500 opacity-40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
        <div className="max-w-5xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 drop-shadow-lg">
            Post Your Job
          </h1>

          {/* Subheading with italic style */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif italic text-white mb-8 drop-shadow-md">
            Our Agents Handle Everything.
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl lg:text-2xl text-white max-w-3xl mx-auto mb-12 drop-shadow-md font-light leading-relaxed">
            Post your job, get matched with verified providers, and pay securely through escrow — all in one platform.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 w-full sm:w-auto">
              Post a Job
            </button>
            <button className="bg-white hover:bg-gray-50 text-blue-600 px-10 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 w-full sm:w-auto">
              Become a Provider
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}