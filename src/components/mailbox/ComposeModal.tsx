"use client";

import React, { useState } from "react";
import {
  Bold,
  Italic,
  Maximize2,
  Minimize2,
  Paperclip,
  Send,
  Smile,
  Trash2,
  Underline,
  Link2,
  X,
} from "lucide-react";

interface ComposeModalProps {
  fromEmail: string;
  onClose: () => void;
  onSend?: (payload: {
    to: string;
    cc: string;
    bcc: string;
    subject: string;
    body: string;
  }) => void;
}

export default function ComposeModal({
  fromEmail,
  onClose,
  onSend,
}: ComposeModalProps) {
  const [to, setTo] = useState("");
  const [cc, setCc] = useState("");
  const [bcc, setBcc] = useState("");
  const [showCc, setShowCc] = useState(false);
  const [showBcc, setShowBcc] = useState(false);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [expanded, setExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSend?.({ to, cc, bcc, subject, body });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-end bg-black/50 p-0 sm:p-6 backdrop-blur-xs">
      <div
        className={`flex flex-col rounded-t-2xl sm:rounded-2xl border border-[#2563EB]/50 bg-[#0E111A] shadow-[0_0_50px_rgba(37,99,235,0.28)] overflow-hidden transition-all ${
          expanded
            ? "w-full max-w-[720px] h-[85dvh]"
            : "w-full sm:w-[480px] h-[520px]"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#121622] px-4 py-3">
          <h3 className="text-xs sm:text-sm font-semibold text-white">
            New Message
          </h3>
          <div className="flex items-center gap-2 text-slate-400">
            <button
              type="button"
              onClick={onClose}
              aria-label="Minimize"
              className="hover:text-white transition-colors"
            >
              <Minimize2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-label="Toggle expand"
              className="hover:text-white transition-colors"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-1 flex-col min-h-0">
          <div className="divide-y divide-white/10 px-4 text-xs sm:text-sm">
            <div className="flex items-center gap-3 py-2.5">
              <span className="w-14 shrink-0 text-xs text-slate-400">From</span>
              <span className="truncate text-slate-200">{fromEmail}</span>
            </div>

            <div className="flex items-center gap-3 py-2">
              <label htmlFor="compose-to" className="w-14 shrink-0 text-xs text-slate-400">
                To
              </label>
              <input
                id="compose-to"
                type="email"
                required
                placeholder="client@company.com"
                value={to}
                onChange={(e) => setTo(e.target.value)}
                className="flex-1 bg-transparent text-white placeholder-slate-500 focus:outline-none"
              />
              <div className="flex items-center gap-2 text-xs text-[#3B82F6]">
                {!showCc && (
                  <button
                    type="button"
                    onClick={() => setShowCc(true)}
                    className="hover:underline"
                  >
                    Cc
                  </button>
                )}
                {!showBcc && (
                  <button
                    type="button"
                    onClick={() => setShowBcc(true)}
                    className="hover:underline"
                  >
                    Bcc
                  </button>
                )}
              </div>
            </div>

            {showCc && (
              <div className="flex items-center gap-3 py-2">
                <label htmlFor="compose-cc" className="w-14 shrink-0 text-xs text-slate-400">
                  Cc
                </label>
                <input
                  id="compose-cc"
                  type="text"
                  placeholder="team@company.com"
                  value={cc}
                  onChange={(e) => setCc(e.target.value)}
                  className="flex-1 bg-transparent text-white placeholder-slate-500 focus:outline-none"
                />
              </div>
            )}

            {showBcc && (
              <div className="flex items-center gap-3 py-2">
                <label htmlFor="compose-bcc" className="w-14 shrink-0 text-xs text-slate-400">
                  Bcc
                </label>
                <input
                  id="compose-bcc"
                  type="text"
                  placeholder="archive@company.com"
                  value={bcc}
                  onChange={(e) => setBcc(e.target.value)}
                  className="flex-1 bg-transparent text-white placeholder-slate-500 focus:outline-none"
                />
              </div>
            )}

            <div className="flex items-center gap-3 py-2">
              <label htmlFor="compose-subject" className="w-14 shrink-0 text-xs text-slate-400">
                Subject
              </label>
              <input
                id="compose-subject"
                type="text"
                required
                placeholder="Project Update & Proposal"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="flex-1 bg-transparent text-white placeholder-slate-500 focus:outline-none"
              />
            </div>
          </div>

          <textarea
            placeholder="Hi Team, sharing the updated proposal and timeline for review."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
            className="flex-1 resize-none bg-transparent p-4 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none"
          />

          {/* Bottom Toolbar */}
          <div className="flex items-center justify-between border-t border-white/10 bg-[#121622] px-4 py-3">
            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#CCFF00] px-4 py-2 text-xs font-bold tracking-wider text-[#0A0B10] shadow-[0_0_20px_rgba(204,255,0,0.3)] hover:bg-[#d8ff33] transition-colors"
              >
                <Send className="h-3.5 w-3.5" />
                <span>SEND</span>
              </button>

              <div className="hidden sm:flex items-center gap-2 text-slate-400">
                <button type="button" aria-label="Bold" className="p-1 hover:text-white">
                  <Bold className="h-3.5 w-3.5" />
                </button>
                <button type="button" aria-label="Italic" className="p-1 hover:text-white">
                  <Italic className="h-3.5 w-3.5" />
                </button>
                <button type="button" aria-label="Underline" className="p-1 hover:text-white">
                  <Underline className="h-3.5 w-3.5" />
                </button>
                <span className="h-4 w-px bg-white/10" />
                <button type="button" aria-label="Attach file" className="p-1 hover:text-white">
                  <Paperclip className="h-3.5 w-3.5" />
                </button>
                <button type="button" aria-label="Insert link" className="p-1 hover:text-white">
                  <Link2 className="h-3.5 w-3.5" />
                </button>
                <button type="button" aria-label="Insert emoji" className="p-1 hover:text-white">
                  <Smile className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Discard draft"
              className="p-1.5 text-slate-400 hover:text-red-400 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
