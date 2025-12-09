'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function EmailVerification() {
  const [email, setEmail] = useState('');
  const router = useRouter();

  const handleContinue = () => {
    console.log('Email:', email);

    // Navigate to IDVerification page
    router.push('/id-verification');
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image src="/hero-image.png" alt="Background" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full px-4">
        <div className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-8">
          <h1 className="text-4xl font-bold text-white mb-4 text-center">Verify Email</h1>
          <p className="text-gray-200 text-sm mb-6 text-center">
            Enter your email to proceed
          </p>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full bg-white/10 text-white placeholder-gray-300 border border-white/30 rounded-lg px-4 py-3 mb-6 focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleContinue}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
