'use client'

import { useState } from 'react'
import { Lock, Eye, EyeOff } from 'lucide-react'

export default function CreatePassword() {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleContinue = () => {
    console.log('Password created')
    // Add your password creation logic here
  }

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/hero-image.png)',
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        {/* Card */}
        <div className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-2xl">
          {/* Title */}
          <h1 className="text-white text-3xl font-semibold mb-3">
            Create Password
          </h1>
          
          {/* Subtitle */}
          <p className="text-white/80 text-sm mb-8">
            Create a strong password so that you can access your account easily.
          </p>

          {/* Password Input */}
          <div className="mb-6">
            <label className="text-white text-sm mb-3 block">
              Create Password
            </label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <Lock className="w-5 h-5 text-white/60" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-12 py-3 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white/80 transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Continue Button */}
          <button
            onClick={handleContinue}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-full transition-colors duration-200 shadow-lg"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  )
}
