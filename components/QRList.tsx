// components/QRList.tsx (Updated)
'use client';

import React, { useEffect, useState } from 'react';
import type { QRItem } from '../types/qr';
import { RefreshCw, Trash2, Copy, ExternalLink, QrCode, Eye } from 'lucide-react';
import {QRCodeCanvas}  from 'qrcode.react';

import QRModal from './QRModal';


export default function QRList({ refreshTrigger }: { refreshTrigger?: number }) {
  const [data, setData] = useState<QRItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [selectedQR, setSelectedQR] = useState<QRItem | null>(null);

  async function loadQRs() {
    try {
      setLoading(true);
      const res = await fetch('/api/qr', { 
        cache: 'no-store',
        headers: {
          'Cache-Control': 'no-cache'
        }
      });
      if (!res.ok) throw new Error('Failed to load QR data');
      const list = await res.json();
      setData(list);
    } catch (err: any) {
      setError(err.message || 'Error loading data');
    } finally {
      setLoading(false);
    }
  }

  async function deleteQR(id: string) {
    if (!confirm('Are you sure you want to delete this QR item?')) return;
    
    setDeletingId(id);
    try {
      const res = await fetch(`/api/qr?id=${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete');
      await loadQRs();
    } catch (err: any) {
      alert(err.message || 'Failed to delete');
    } finally {
      setDeletingId(null);
    }
  }

  function copyToClipboard(text: string) {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  }

  function isURL(text: string) {
    try {
      new URL(text);
      return true;
    } catch {
      return false;
    }
  }

  useEffect(() => {
    loadQRs();
  }, [refreshTrigger]);

  if (error) return (
    <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
      <p className="text-red-600">{error}</p>
      <button 
        onClick={loadQRs}
        className="mt-2 px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200"
      >
        Retry
      </button>
    </div>
  );

  if (loading) return (
    <div className="flex items-center justify-center p-8">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-700"></div>
    </div>
  );

  return (
    <>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">Saved QR Items</h2>
            <p className="text-sm text-slate-500">{data.length} QR code{data.length !== 1 ? 's' : ''} saved</p>
          </div>
          <button
            onClick={loadQRs}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {data.length === 0 && (
          <div className="text-center p-12 border-2 border-dashed border-slate-200 rounded-2xl bg-gradient-to-b from-white to-slate-50">
            <div className="inline-flex p-4 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl mb-4">
              <QrCode className="text-blue-600" size={48} />
            </div>
            <h3 className="text-lg font-medium text-slate-700 mb-2">No QR codes yet</h3>
            <p className="text-slate-500 max-w-sm mx-auto">
              Create your first QR code by filling out the form on the left
            </p>
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {data.map((item) => (
            <div 
              key={item.id} 
              className="group p-5 border border-slate-200 rounded-2xl bg-gradient-to-br from-white to-slate-50 hover:shadow-xl transition-all duration-300 hover:border-blue-200 hover:-translate-y-1"
            >
              <div className="flex flex-col h-full">
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-lg text-slate-800 truncate pr-2">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                          {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : ''}
                        </span>
                        <button
                          onClick={() => setSelectedQR(item)}
                          className="flex items-center gap-1 text-xs px-3 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full hover:from-green-600 hover:to-emerald-600 transition-all"
                        >
                          <Eye size={12} />
                          View QR
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  {/* QR Code Preview */}
                  <div className="mb-4 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-indigo-50/50 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => setSelectedQR(item)}
                        className="px-4 py-2 bg-white border-2 border-blue-500 text-blue-600 font-medium rounded-lg shadow-lg hover:bg-blue-50 transition-all"
                      >
                        View Full QR
                      </button>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center gap-4">
                      <div className="flex-shrink-0">
                        <div className="p-2 bg-white border border-slate-300 rounded-lg">
                          <QRCodeCanvas
                            value={item.payload}
                            size={80}
                            level="M"
                            bgColor="#FFFFFF"
                            fgColor="#1e293b"
                            includeMargin={false}
                          />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium text-slate-600">Content:</span>
                          <div className="flex gap-1">
                            <button
                              onClick={() => copyToClipboard(item.payload)}
                              className="p-1 hover:bg-slate-100 rounded"
                              title="Copy to clipboard"
                            >
                              <Copy size={14} />
                            </button>
                            {isURL(item.payload) && (
                              <a
                                href={item.payload}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1 hover:bg-slate-100 rounded"
                                title="Open link"
                              >
                                <ExternalLink size={14} />
                              </a>
                            )}
                          </div>
                        </div>
                        <p className="text-sm text-slate-600 break-words font-mono line-clamp-2">
                          {item.payload}
                        </p>
                      </div>
                    </div>
                  </div>

                  {item.tags?.length ? (
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((t, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 text-xs font-medium border border-blue-100"
                          >
                            #{t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                  <span className="text-xs text-slate-500">
                    Created {item.createdAt ? new Date(item.createdAt).toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    }) : ''}
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedQR(item)}
                      className="px-3 py-1 text-sm bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg hover:from-blue-600 hover:to-indigo-600 transition-all"
                    >
                      View QR
                    </button>
                    <button
                      onClick={() => deleteQR(item.id)}
                      disabled={deletingId === item.id}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                      title="Delete"
                    >
                      {deletingId === item.id ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-500"></div>
                      ) : (
                        <Trash2 size={18} />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* QR Modal */}
      {selectedQR && (
        <QRModal
          isOpen={!!selectedQR}
          onClose={() => setSelectedQR(null)}
          title={selectedQR.title}
          payload={selectedQR.payload}
        />
      )}
    </>
  );
}