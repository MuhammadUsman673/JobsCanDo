import React from 'react';
import Image from 'next/image';

export default function JobProcessCards() {
  const cards = [
    {
      id: 1,
      title: "Post a Job",
      description: "Tell us what you need in a few quick fields — service type, details, and timing. No calls, no searching, no back-and-forth. Just submit and move on with your day.",
      image: "/job1.jpg",
      gradient: "linear-gradient(0deg, rgba(37, 99, 235, 0.92) -23.12%, rgba(21, 56, 133, 0.37) 85.05%)",
      width: "lg:w-[820px]"
    },
    {
      id: 2,
      title: "Get Matched",
      description: "Our agents review your request and pair you with a verified provider who fits the job.",
      image: "/job2.jpg",
      gradient: "linear-gradient(0deg, rgba(37, 99, 235, 0.92) -23.12%, rgba(21, 56, 133, 0.37) 85.05%)",
      width: "lg:w-[410px]"
    },
    {
      id: 3,
      title: "Pay Securely",
      description: "You pay us, we hold the payment; once the job is completed we will pay the provider",
      image: "/job3.jpg",
      gradient: "linear-gradient(0deg, rgba(15, 23, 42, 0.95) -23.12%, rgba(30, 41, 59, 0.85) 85.05%)",
      width: "lg:w-[410px]",
      hasIcon: true
    },
    {
      id: 4,
      title: "Job Done",
      description: "The provider completes the task while you track progress through real-time updates and chat. No miscommunication, no surprises, no unprofessional behavior.",
      image: "/job4.jpg",
      gradient: "linear-gradient(0deg, rgba(37, 99, 235, 0.92) -23.12%, rgba(21, 56, 133, 0.37) 85.05%)",
      width: "lg:w-[820px]"
    }
  ];

  return (
    <div className="min-h-screen bg-white py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1300px] mx-auto px-2 sm:px-4">
        {/* First Row - Stack vertically on mobile */}
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-8 mb-4 sm:mb-6 lg:mb-8">
          {/* Card 1 - Full width on mobile, 820px on lg+ */}
          <div
            className={`relative rounded-[20px] overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 w-full ${cards[0].width} h-[280px] sm:h-[320px] md:h-[350px] lg:h-[405px]`}
          >
            <div className="absolute inset-0">
              <Image
                src={cards[0].image}
                alt={cards[0].title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 820px"
              />
              <div 
                className="absolute inset-0"
                style={{ background: cards[0].gradient }}
              ></div>
            </div>
            <div className="relative z-10 h-full p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-end text-white">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-2 sm:mb-3 lg:mb-4 leading-tight">
                {cards[0].title}
              </h2>
              <p className="text-sm sm:text-base md:text-lg lg:text-lg text-white/90 leading-relaxed max-w-full lg:max-w-lg">
                {cards[0].description}
              </p>
            </div>
          </div>

          {/* Card 2 - Full width on mobile, 410px on lg+ */}
          <div
            className={`relative rounded-[20px] overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 w-full ${cards[1].width} h-[280px] sm:h-[320px] md:h-[350px] lg:h-[405px]`}
          >
            <div className="absolute inset-0">
              <Image
                src={cards[1].image}
                alt={cards[1].title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 410px"
              />
              <div 
                className="absolute inset-0"
                style={{ background: cards[1].gradient }}
              ></div>
            </div>
            <div className="relative z-10 h-full p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-end text-white">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold mb-2 sm:mb-3 lg:mb-4 leading-tight">
                {cards[1].title}
              </h2>
              <p className="text-sm sm:text-base md:text-base lg:text-base text-white/90 leading-relaxed max-w-full lg:max-w-sm">
                {cards[1].description}
              </p>
            </div>
          </div>
        </div>

        {/* Second Row - Stack vertically on mobile */}
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-8">
          {/* Card 3 - Full width on mobile, 410px on lg+ */}
          <div
            className={`relative rounded-[20px] overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 w-full ${cards[2].width} h-[280px] sm:h-[320px] md:h-[350px] lg:h-[405px]`}
          >
            <div className="absolute inset-0">
              <Image
                src={cards[2].image}
                alt={cards[2].title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 410px"
              />
              <div 
                className="absolute inset-0"
                style={{ background: cards[2].gradient }}
              ></div>
            </div>
            <div className="relative z-10 h-full p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-end text-white">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold mb-2 sm:mb-3 lg:mb-4 leading-tight">
                {cards[2].title}
              </h2>
              <p className="text-sm sm:text-base md:text-base lg:text-base text-white/90 leading-relaxed max-w-full lg:max-w-xs">
                {cards[2].description}
              </p>
            </div>
            {cards[2].hasIcon && (
              <div className="hidden lg:block absolute right-12 bottom-12 opacity-20">
                <svg className="w-36 lg:w-48 h-36 lg:h-48" viewBox="0 0 200 200" fill="none">
                  <rect x="15" y="50" width="110" height="70" rx="6" fill="#60a5fa" opacity="0.9"/>
                  <rect x="15" y="63" width="110" height="12" fill="white" opacity="0.5"/>
                  <rect x="25" y="90" width="30" height="8" rx="2" fill="white" opacity="0.6"/>
                  <rect x="115" y="100" width="50" height="55" rx="6" fill="#3b82f6"/>
                  <path d="M 140 100 C 140 85, 155 85, 155 100 L 155 110 L 125 110 L 125 100 C 125 85, 140 85, 140 100" 
                        fill="none" stroke="#3b82f6" strokeWidth="8"/>
                  <circle cx="140" cy="130" r="8" fill="white"/>
                  <rect x="137" y="130" width="6" height="12" rx="1" fill="white"/>
                </svg>
              </div>
            )}
          </div>

          {/* Card 4 - Full width on mobile, 820px on lg+ */}
          <div
            className={`relative rounded-[20px] overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 w-full ${cards[3].width} h-[280px] sm:h-[320px] md:h-[350px] lg:h-[405px]`}
          >
            <div className="absolute inset-0">
              <Image
                src={cards[3].image}
                alt={cards[3].title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 820px"
              />
              <div 
                className="absolute inset-0"
                style={{ background: cards[3].gradient }}
              ></div>
            </div>
            <div className="relative z-10 h-full p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-end text-white">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-2 sm:mb-3 lg:mb-4 leading-tight">
                {cards[3].title}
              </h2>
              <p className="text-sm sm:text-base md:text-lg lg:text-lg text-white/90 leading-relaxed max-w-full lg:max-w-lg">
                {cards[3].description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}