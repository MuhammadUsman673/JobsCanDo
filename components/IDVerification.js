'use client'; // ← MUST be the first line

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Upload } from 'lucide-react';

export default function IDVerification() {
  const router = useRouter();
  const [frontFile, setFrontFile] = useState(null);
  const [backFile, setBackFile] = useState(null);

  const handleFileUpload = (e, side) => {
    const file = e.target.files?.[0];
    if (file) {
      side === 'front' ? setFrontFile(file) : setBackFile(file);
    }
  };

  const handleDrop = (e, side) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      side === 'front' ? setFrontFile(file) : setBackFile(file);
    }
  };

  const handleDragOver = (e) => e.preventDefault();

  const handleContinue = () => {
    console.log('Front file:', frontFile);
    console.log('Back file:', backFile);

    router.push('/create-password'); // Navigate to CreatePassword
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(/hero-image.png)' }}>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-8">
        <div className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl">
          <h1 className="text-white text-3xl font-semibold mb-3">ID Verification</h1>
          <p className="text-white/80 text-sm mb-8">Upload your ID to proceed securely.</p>

          {/* Front Side */}
          <div className="mb-6">
            <label className="text-white text-sm mb-3 block">ID Front Side</label>
            <div
              onDrop={(e) => handleDrop(e, 'front')}
              onDragOver={handleDragOver}
              className="relative border-2 border-dashed border-white/30 rounded-2xl bg-white/5 hover:bg-white/10 cursor-pointer"
            >
              <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 'front')} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
              <div className="flex flex-col items-center justify-center py-12 px-4">
                <Upload className="w-8 h-8 text-white/60 mb-3" />
                <p className="text-white/70 text-sm text-center">{frontFile ? frontFile.name : 'Click or drag file to upload'}</p>
              </div>
            </div>
          </div>

          {/* Back Side */}
          <div className="mb-8">
            <label className="text-white text-sm mb-3 block">ID Back Side</label>
            <div
              onDrop={(e) => handleDrop(e, 'back')}
              onDragOver={handleDragOver}
              className="relative border-2 border-dashed border-white/30 rounded-2xl bg-white/5 hover:bg-white/10 cursor-pointer"
            >
              <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 'back')} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
              <div className="flex flex-col items-center justify-center py-12 px-4">
                <Upload className="w-8 h-8 text-white/60 mb-3" />
                <p className="text-white/70 text-sm text-center">{backFile ? backFile.name : 'Click or drag file to upload'}</p>
              </div>
            </div>
          </div>

          {/* Continue Button */}
          <button onClick={handleContinue} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-full shadow-lg">
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
