"use client";

import React, { useState } from "react";
import {
  AlertOctagon,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Inbox,
  Mail,
  Pencil,
  RefreshCw,
  Send,
  Star,
  Tag,
  Trash2,
} from "lucide-react";
import ComposeModal from "./ComposeModal";

export interface EmailMessage {
  id: string;
  sender: string;
  senderEmail: string;
  subject: string;
  preview: string;
  body: string;
  label: "Work" | "Personal";
  time: string;
  starred?: boolean;
  unread?: boolean;
  folder: string;
}

const FOLDERS = [
  { id: "inbox", label: "Inbox", icon: Inbox, count: 4 },
  { id: "starred", label: "Starred", icon: Star },
  { id: "snoozed", label: "Snoozed", icon: Clock },
  { id: "sent", label: "Sent", icon: Send },
  { id: "drafts", label: "Drafts", icon: FileText, count: 2 },
  { id: "important", label: "Important", icon: Tag },
  { id: "all", label: "All Mail", icon: Mail },
  { id: "spam", label: "Spam", icon: AlertOctagon },
  { id: "bin", label: "Bin", icon: Trash2 },
];

const INITIAL_MESSAGES: EmailMessage[] = [
  {
    id: "1",
    sender: "Alex Rivera",
    senderEmail: "alex.rivera@company.com",
    subject: "Project Kickoff Meeting & Notes",
    preview: "Hi Krishna, attaching the kickoff deck and action items...",
    body: "Hi Krishna,\n\nAttaching the kickoff deck and action items from today's sync. Let's review the milestones before Friday.\n\nBest,\nAlex",
    label: "Work",
    time: "10:24 AM",
    unread: true,
    starred: true,
    folder: "inbox",
  },
  {
    id: "2",
    sender: "Sarah Chen",
    senderEmail: "sarah.chen@design.io",
    subject: "Updated Design Specs & Assets",
    preview: "Here are the final glassmorphic tokens and Figma links...",
    body: "Hi Krishna,\n\nHere are the final glassmorphic tokens and Figma links for the unified Gmail workspace.\n\nThanks,\nSarah",
    label: "Personal",
    time: "Yesterday",
    unread: true,
    folder: "inbox",
  },
  {
    id: "3",
    sender: "David Kim",
    senderEmail: "david.kim@eng.org",
    subject: "Weekly Status Report #42",
    preview: "All IMAP/SMTP sync checks passed with 99.98% uptime...",
    body: "Team,\n\nAll IMAP/SMTP sync checks passed with 99.98% uptime this week.\n\nRegards,\nDavid",
    label: "Work",
    time: "Dec 18",
    folder: "inbox",
  },
  {
    id: "4",
    sender: "Google Workspace",
    senderEmail: "no-reply@accounts.google.com",
    subject: "Security Alert: New device login",
    preview: "Your Google Account was just signed in to from a new device...",
    body: "Your Google Account was just signed in to from a new Windows device. If this was you, you can safely ignore this email.",
    label: "Personal",
    time: "Dec 16",
    folder: "inbox",
  },
];

interface MailboxClientProps {
  userEmail: string;
}

export default function MailboxClient({ userEmail }: MailboxClientProps) {
  const [messages, setMessages] = useState<EmailMessage[]>(INITIAL_MESSAGES);
  const [activeFolder, setActiveFolder] = useState("inbox");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [composeOpen, setComposeOpen] = useState(false);

  const visibleMessages = messages.filter((m) => {
    if (activeFolder === "all") return m.folder !== "bin";
    if (activeFolder === "starred") return m.starred && m.folder !== "bin";
    return m.folder === activeFolder;
  });

  const selectedMessage = messages.find((m) => m.id === selectedId) || null;

  const toggleStar = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, starred: !m.starred } : m))
    );
  };

  const handleSend = (payload: {
    to: string;
    cc: string;
    bcc: string;
    subject: string;
    body: string;
  }) => {
    const newMsg: EmailMessage = {
      id: Date.now().toString(),
      sender: "Me",
      senderEmail: userEmail,
      subject: payload.subject,
      preview: payload.body.slice(0, 80),
      body: payload.body,
      label: "Work",
      time: "Just now",
      folder: "sent",
    };
    setMessages((prev) => [newMsg, ...prev]);
  };

  return (
    <div className="flex flex-col md:flex-row rounded-2xl border border-white/10 bg-[#0E111A]/95 overflow-hidden min-h-[540px] shadow-[0_0_40px_rgba(0,0,0,0.4)]">
      {/* Left Mail Folders Sidebar */}
      <aside className="w-full md:w-[220px] shrink-0 border-b md:border-b-0 md:border-r border-white/10 bg-[#0B0D14]/80 p-3">
        <button
          type="button"
          onClick={() => setComposeOpen(true)}
          className="mb-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#CCFF00] py-2.5 text-xs font-bold tracking-wider text-[#0A0B10] shadow-[0_0_20px_rgba(204,255,0,0.3)] hover:bg-[#d8ff33] transition-colors"
        >
          <Pencil className="h-3.5 w-3.5" />
          <span>Compose</span>
        </button>

        <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible">
          {FOLDERS.map((folder) => {
            const Icon = folder.icon;
            const active = activeFolder === folder.id;
            return (
              <button
                key={folder.id}
                type="button"
                onClick={() => {
                  setActiveFolder(folder.id);
                  setSelectedId(null);
                }}
                className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "bg-[#1D63FF]/20 text-[#CCFF00] border border-[#2563EB]/40"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-3.5 w-3.5" />
                  <span>{folder.label}</span>
                </span>
                {folder.count && (
                  <span className="ml-2 text-[10px] font-semibold text-slate-300">
                    {folder.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Right: Message List or Email Reader */}
      <div className="flex-1 flex flex-col min-w-0">
        {selectedMessage ? (
          <div className="flex flex-1 flex-col p-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="inline-flex items-center gap-2 text-xs text-slate-300 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to {activeFolder}</span>
              </button>
              <span className="text-xs text-slate-400">
                {selectedMessage.time}
              </span>
            </div>

            <div className="mt-4">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base sm:text-lg font-semibold text-white">
                  {selectedMessage.subject}
                </h2>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                    selectedMessage.label === "Work"
                      ? "bg-[#1D63FF]/20 text-[#60A5FA] border border-[#1D63FF]/40"
                      : "bg-[#CCFF00]/10 text-[#CCFF00] border border-[#CCFF00]/40"
                  }`}
                >
                  {selectedMessage.label}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-400">
                From: <span className="text-slate-200">{selectedMessage.sender}</span>{" "}
                &lt;{selectedMessage.senderEmail}&gt;
              </p>
            </div>

            <div className="mt-5 flex-1 whitespace-pre-line rounded-xl border border-white/10 bg-[#121622]/70 p-4 text-xs sm:text-sm leading-relaxed text-slate-200">
              {selectedMessage.body}
            </div>
          </div>
        ) : (
          <>
            {/* List Toolbar */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-xs text-slate-300">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  aria-label="Select all messages"
                  className="h-3.5 w-3.5 rounded border-white/20 bg-transparent accent-[#CCFF00]"
                />
                <button
                  type="button"
                  aria-label="Refresh"
                  className="p-1 text-slate-400 hover:text-white transition-colors"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                </button>
                <span className="font-medium text-white">
                  All Messages ({visibleMessages.length})
                </span>
              </div>

              <div className="flex items-center gap-2 text-slate-400">
                <span>
                  1-{visibleMessages.length} of {visibleMessages.length}
                </span>
                <ChevronLeft className="h-4 w-4" />
                <ChevronRight className="h-4 w-4" />
              </div>
            </div>

            {/* Email Rows */}
            <div className="divide-y divide-white/10">
              {visibleMessages.length === 0 ? (
                <div className="py-16 text-center text-xs text-slate-400">
                  No messages in this folder.
                </div>
              ) : (
                visibleMessages.map((msg) => (
                  <div
                    key={msg.id}
                    onClick={() => setSelectedId(msg.id)}
                    className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-white/[0.03] cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <input
                        type="checkbox"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Select ${msg.subject}`}
                        className="h-3.5 w-3.5 shrink-0 rounded border-white/20 bg-transparent accent-[#CCFF00]"
                      />
                      <button
                        type="button"
                        onClick={(e) => toggleStar(msg.id, e)}
                        aria-label="Star message"
                        className="shrink-0 text-slate-500 hover:text-[#CCFF00]"
                      >
                        <Star
                          className={`h-3.5 w-3.5 ${
                            msg.starred ? "fill-[#CCFF00] text-[#CCFF00]" : ""
                          }`}
                        />
                      </button>

                      <div className="min-w-0">
                        <p
                          className={`truncate text-xs sm:text-sm ${
                            msg.unread
                              ? "font-semibold text-white"
                              : "font-medium text-slate-300"
                          }`}
                        >
                          {msg.sender}
                        </p>
                        <p className="truncate text-xs text-slate-400">
                          {msg.subject}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                          msg.label === "Work"
                            ? "bg-[#1D63FF]/20 text-[#60A5FA] border border-[#1D63FF]/40"
                            : "bg-[#CCFF00]/10 text-[#CCFF00] border border-[#CCFF00]/40"
                        }`}
                      >
                        {msg.label}
                      </span>
                      <span className="w-16 text-right text-[11px] text-slate-400">
                        {msg.time}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>

      {composeOpen && (
        <ComposeModal
          fromEmail={userEmail}
          onClose={() => setComposeOpen(false)}
          onSend={handleSend}
        />
      )}
    </div>
  );
}
