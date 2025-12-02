// app/page.tsx (Updated - Add this to the main page if you want a dedicated QR preview area)
'use client';

import React, { useState } from 'react';
import QRForm from '../components/QRForm';
import QRList from '@/components/QRList';
// import QRPreview from '@/components/QRPreview'; // We'll create this component
import { QrCode, Zap, Scan } from 'lucide-react';
import {QRCodeCanvas}  from 'qrcode.react';


// Add this new component
function QRPreviewSection() {
  const [previewText, setPreviewText] = useState('https://example.com');
  
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm mb-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg">
          <Scan className="text-white" size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">QR Code Preview</h2>
          <p className="text-sm text-slate-500">See how your QR codes will look</p>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-3">
            Preview Content
          </label>
          <textarea
            value={previewText}
            onChange={(e) => setPreviewText(e.target.value)}
            placeholder="Enter text to see QR preview"
            rows={4}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none resize-none transition-all"
          />
        </div>
        <div className="flex flex-col items-center justify-center">
          <div className="mb-4 p-4 bg-white border-4 border-white rounded-2xl shadow-lg">
            <QRCodeCanvas
              value={previewText}
              size={180}
              level="H"
              includeMargin={true}
              bgColor="#FFFFFF"
              fgColor="#1e293b"
            />
          </div>
          <p className="text-sm text-slate-500 text-center">
            Scan this code with your phone's camera
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleQRAdded = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 md:mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 rounded-2xl shadow-lg">
              <QrCode className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
                QR Code Manager
              </h1>
              <p className="text-slate-600 mt-2">
                Create, manage, and scan QR codes in one place
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-blue-600 bg-blue-50 px-4 py-2 rounded-full w-fit">
            <Zap size={14} />
            <span>View QR codes • Download images • Copy content</span>
          </div>
        </div>

        {/* Optional QR Preview Section - Uncomment if you want it */}
        {/* <QRPreviewSection /> */}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Form */}
          <div className="lg:sticky lg:top-8 lg:self-start">
            <QRForm onAdded={handleQRAdded} />
            
            {/* Stats Card */}
            <div className="mt-6 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <h3 className="font-semibold text-slate-800 mb-4">Features</h3>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
                  <span><strong>View QR:</strong> Click "View QR" to see full-size code</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                  <span><strong>Download:</strong> Save QR as PNG image</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-1.5"></div>
                  <span><strong>Copy:</strong> Copy payload text with one click</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column - List */}
          <div>
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <QRList refreshTrigger={refreshTrigger} />
            </div>
            
            {/* QR Info Card */}
            <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <QrCode className="text-blue-600" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-blue-800 mb-2">About QR Codes</h4>
                  <p className="text-sm text-blue-700">
                    QR codes can store URLs, contact info, Wi-Fi credentials, text messages, 
                    and more. Each saved QR can be viewed, downloaded, and shared.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}