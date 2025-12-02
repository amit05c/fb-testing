// components/QRForm.tsx
'use client';

import React, { useState } from 'react';
import { Save, QrCode, Sparkles } from 'lucide-react';

export default function QRForm({ onAdded }: { onAdded?: () => void }) {
  const [title, setTitle] = useState('');
  const [payload, setPayload] = useState('');
  const [tags, setTags] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    
    if (!title.trim() || !payload.trim()) {
      return setError('Title and payload are required');
    }
    
    setLoading(true);
    try {
      const res = await fetch('/api/qr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          title, 
          payload, 
          tags: tags ? tags.split(',').map(t => t.trim()).filter(t => t) : [] 
        })
      });
      
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to save QR code');
      }
      
      // Reset form
      setTitle('');
      setPayload('');
      setTags('');
      setSuccess(true);
      
      // Call the refresh callback
      if (onAdded) {
        onAdded();
      }
      
      // Auto hide success message after 3 seconds
      setTimeout(() => setSuccess(false), 3000);
      
    } catch (err: any) {
      setError(err?.message || 'Failed to save QR code');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-gradient-to-br from-white to-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg">
          <QrCode className="text-white" size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Create New QR</h2>
          <p className="text-sm text-slate-500">Generate QR code from any text or URL</p>
        </div>
      </div>

      <form onSubmit={submit} className="space-y-6">
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 font-medium">{error}</p>
          </div>
        )}

        {success && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg animate-pulse">
            <p className="text-green-600 font-medium flex items-center gap-2">
              <Sparkles size={16} />
              QR Code saved successfully! Refreshing list...
            </p>
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Title *
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a descriptive title"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-black"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Payload (QR Content) *
            </label>
            <textarea
              value={payload}
              onChange={(e) => setPayload(e.target.value)}
              placeholder="Enter text, URL, or any data for QR code"
              rows={4}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none resize-none transition-all font-mono text-black"
              required
            />
            <p className="mt-2 text-xs text-slate-500">
              This can be a URL, text, Wi-Fi credentials, contact info, etc.
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Tags <span className="text-slate-400 font-normal">(comma separated)</span>
            </label>
            <input
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="e.g., work, personal, urls"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
            />
            <p className="mt-2 text-xs text-slate-500">
              Add tags to organize your QR codes
            </p>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || !title.trim() || !payload.trim()}
          className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Saving...
            </>
          ) : (
            <>
              <Save size={20} />
              Save QR Code
            </>
          )}
        </button>
      </form>
    </div>
  );
}