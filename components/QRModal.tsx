// components/QRModal.tsx
'use client';

import React from 'react';
import { X, Download, Copy } from 'lucide-react';
import {QRCodeCanvas}  from 'qrcode.react';

interface QRModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  payload: string;
}

export default function QRModal({ isOpen, onClose, title, payload }: QRModalProps) {
  if (!isOpen) return null;

  const downloadQR = () => {
    const canvas = document.getElementById('qr-code') as HTMLCanvasElement;
    if (canvas) {
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `qr-${title.replace(/\s+/g, '-').toLowerCase()}.png`;
      link.href = url;
      link.click();
    }
  };

  const copyPayload = () => {
    navigator.clipboard.writeText(payload);
    // You could add a toast notification here
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <div>
            <h3 className="text-xl font-bold text-slate-800">{title}</h3>
            <p className="text-sm text-slate-500 mt-1">Scan this QR code</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* QR Code */}
        <div className="p-8 flex flex-col items-center">
          <div className="mb-6 p-4 bg-white border-4 border-white rounded-2xl shadow-lg">
            <QRCodeCanvas
              id="qr-code"
              value={payload}
              size={256}
              level="H"
              includeMargin={true}
              bgColor="#FFFFFF"
              fgColor="#1e293b"
              // renderAs="canvas"
            />
          </div>
          
          <div className="w-full bg-slate-50 rounded-xl p-4 mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-600">Payload:</span>
              <button
                onClick={copyPayload}
                className="flex items-center gap-1 px-3 py-1 text-sm bg-slate-200 hover:bg-slate-300 rounded-lg transition-colors"
              >
                <Copy size={14} />
                Copy
              </button>
            </div>
            <p className="text-sm text-slate-700 break-words font-mono bg-white p-3 rounded-lg">
              {payload.length > 100 ? `${payload.substring(0, 100)}...` : payload}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-6 border-t border-slate-200">
          <button
            onClick={downloadQR}
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all"
          >
            <Download size={20} />
            Download PNG
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-3 border border-slate-300 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}