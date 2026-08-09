import React, { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { StorageService } from '../data/storage';
import type { ContactMessage } from '../types';

interface AdminMessagesProps {
  messages: ContactMessage[];
}

export const AdminMessages: React.FC<AdminMessagesProps> = ({ messages }) => {
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

  const handleSelectMessage = (msg: ContactMessage) => {
    setSelectedMessage(msg);
    if (msg.status === 'unread') {
      StorageService.updateMessageStatus(msg.id, 'read');
    }
  };

  const handleUpdateStatus = (id: string, status: ContactMessage['status']) => {
    StorageService.updateMessageStatus(id, status);
    if (selectedMessage && selectedMessage.id === id) {
      setSelectedMessage({ ...selectedMessage, status });
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this contact message?')) {
      StorageService.deleteMessage(id);
      if (selectedMessage && selectedMessage.id === id) {
        setSelectedMessage(null);
      }
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div>
        <h1 className="text-2xl font-extrabold font-heading text-slate-900">
          Contact Messages Inbox
        </h1>
        <p className="text-xs text-slate-500">
          Inquiries submitted via the website contact form.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Messages List */}
        <div className="lg:col-span-1 bg-white rounded-2xl border border-slate-200 p-4 space-y-2 max-h-[75vh] overflow-y-auto">
          {messages.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">
              No messages received yet.
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                onClick={() => handleSelectMessage(msg)}
                className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-all ${
                  selectedMessage?.id === msg.id
                    ? 'bg-blue-50 border-blue-300 shadow-sm'
                    : msg.status === 'unread'
                    ? 'bg-white border-slate-200 font-bold hover:bg-slate-50'
                    : 'bg-slate-50/70 border-slate-100 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-slate-900">{msg.name}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${
                    msg.status === 'unread' ? 'bg-red-100 text-red-700' :
                    msg.status === 'replied' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {msg.status}
                  </span>
                </div>
                <div className="text-[11px] font-semibold text-blue-600 capitalize mb-1">
                  {msg.subject} inquiry
                </div>
                <p className="text-slate-500 line-clamp-2 text-[11px]">
                  {msg.message}
                </p>
              </div>
            ))
          )}
        </div>

        {/* Message Details Pane */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
          {selectedMessage ? (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-xl font-bold font-heading text-slate-900">
                    {selectedMessage.name}
                  </h2>
                  <p className="text-xs text-blue-600 font-semibold mt-0.5">
                    {selectedMessage.email} {selectedMessage.phone ? `• ${selectedMessage.phone}` : ''}
                  </p>
                  {selectedMessage.organization && (
                    <p className="text-xs text-slate-500 mt-0.5">
                      Organization: {selectedMessage.organization}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleUpdateStatus(selectedMessage.id, selectedMessage.status === 'replied' ? 'read' : 'replied')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                      selectedMessage.status === 'replied'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {selectedMessage.status === 'replied' ? 'Marked Replied' : 'Mark as Replied'}
                  </button>

                  <button
                    onClick={() => handleDelete(selectedMessage.id)}
                    className="p-1.5 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase text-slate-400">Subject Category</span>
                <span className="block text-xs font-bold text-slate-800 uppercase tracking-wide">
                  {selectedMessage.subject}
                </span>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase text-slate-400">Message Content</span>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 leading-relaxed whitespace-pre-line">
                  {selectedMessage.message}
                </div>
              </div>

              <div className="text-[11px] text-slate-400 font-mono">
                Received at: {new Date(selectedMessage.createdAt).toLocaleString()}
              </div>
            </div>
          ) : (
            <div className="text-center py-24 text-slate-400 text-xs">
              Select a message from the left inbox list to inspect details.
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
