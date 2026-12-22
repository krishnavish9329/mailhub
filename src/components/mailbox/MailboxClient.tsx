"use client";

import React, { useEffect, useState } from "react";
import {
  AlertOctagon,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  Folder,
  Inbox,
  Mail,
  Pencil,
  RefreshCw,
  Search,
  Send,
  Star,
  Tag,
  Trash2,
} from "lucide-react";
import { mailboxApi } from "@/api/mailbox.api";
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

interface FolderItem {
  id: string;
  label: string;
  count?: number;
}

const DEFAULT_FOLDERS: FolderItem[] = [
  { id: "inbox", label: "Inbox", count: 4 },
  { id: "starred", label: "Starred" },
  { id: "snoozed", label: "Snoozed" },
  { id: "sent", label: "Sent" },
  { id: "drafts", label: "Drafts", count: 2 },
  { id: "important", label: "Important" },
  { id: "all", label: "All Mail" },
  { id: "spam", label: "Spam" },
  { id: "bin", label: "Bin" },
];

function getFolderIcon(id: string) {
  const key = id.toLowerCase();
  if (key.includes("inbox")) return Inbox;
  if (key.includes("star") || key.includes("flag")) return Star;
  if (key.includes("snooze")) return Clock;
  if (key.includes("sent")) return Send;
  if (key.includes("draft")) return FileText;
  if (key.includes("important")) return Tag;
  if (key.includes("all")) return Mail;
  if (key.includes("spam") || key.includes("junk")) return AlertOctagon;
  if (key.includes("bin") || key.includes("trash")) return Trash2;
  return Folder;
}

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
  const [mailboxId, setMailboxId] = useState<string>("");
  const [messages, setMessages] = useState<EmailMessage[]>(INITIAL_MESSAGES);
  const [emailsLoading, setEmailsLoading] = useState(false);
  const [folders, setFolders] = useState<FolderItem[]>(DEFAULT_FOLDERS);
  const [activeFolder, setActiveFolder] = useState("inbox");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedDetail, setSelectedDetail] = useState<{
    bodyHtml?: string;
    bodyText?: string;
  } | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [composeOpen, setComposeOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 5;

  const fetchEmails = async (id: string, folder: string) => {
    if (!id) return;
    setEmailsLoading(true);
    try {
      const apiEmails = await mailboxApi.getEmails(
        id,
        folder.toUpperCase(),
        25
      );
      if (Array.isArray(apiEmails)) {
        const mapped: EmailMessage[] = apiEmails.map(
          (e: {
            id?: string;
            _id?: string;
            uid?: string | number;
            fromName?: string;
            fromAddress?: string;
            from?: string | { name?: string; address?: string };
            sender?: string;
            senderEmail?: string;
            subject?: string;
            snippet?: string;
            preview?: string;
            text?: string;
            body?: string;
            html?: string;
            label?: string;
            date?: string;
            createdAt?: string;
            time?: string;
            isStarred?: boolean;
            starred?: boolean;
            isRead?: boolean;
            unread?: boolean;
          }, idx: number) => {
            const fromObj = typeof e.from === "object" && e.from ? e.from : null;
            const senderName =
              e.fromName ||
              fromObj?.name ||
              (typeof e.from === "string" ? e.from : "") ||
              e.sender ||
              e.fromAddress ||
              "Unknown";
            const senderAddr =
              e.fromAddress || fromObj?.address || e.senderEmail || "";
            const rawDate = e.date || e.createdAt || e.time || "";
            const formattedTime = rawDate
              ? new Date(rawDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              : "";

            return {
              id: String(e.id || e._id || e.uid || idx),
              sender: senderName,
              senderEmail: senderAddr,
              subject: e.subject || "(No Subject)",
              preview: e.snippet || e.preview || e.text || "",
              body: e.body || e.text || e.snippet || "",
              label: e.label === "Personal" ? "Personal" : "Work",
              time: formattedTime,
              starred: Boolean(e.isStarred ?? e.starred),
              unread: e.unread ?? (e.isRead === false),
              folder: folder.toLowerCase(),
            };
          }
        );
        setMessages(mapped);
      }
    } catch {
      // Keep existing messages on error
    } finally {
      setEmailsLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const mailboxes = await mailboxApi.getMailboxes();
        const id = mailboxes[0]?.id;
        if (!id || !mounted) return;
        setMailboxId(id);

        const apiFolders = await mailboxApi.getFolders(id);
        if (mounted && Array.isArray(apiFolders) && apiFolders.length > 0) {
          const mapped: FolderItem[] = apiFolders.map(
            (f: {
              folder?: string;
              id?: string;
              path?: string;
              name?: string;
              label?: string;
              unread?: number;
              total?: number;
              unseen?: number;
              count?: number;
              messages?: number;
            }) => {
              const rawName = f.folder || f.name || f.label || f.path || "Folder";
              const formattedLabel =
                rawName.charAt(0).toUpperCase() + rawName.slice(1).toLowerCase();
              const unreadCount =
                f.unread ?? f.unseen ?? f.count ?? f.messages;
              return {
                id: rawName.toLowerCase(),
                label: formattedLabel,
                count: unreadCount && unreadCount > 0 ? unreadCount : undefined,
              };
            }
          );
          const FOLDER_ORDER = ["inbox", "starred", "snoozed", "sent", "drafts", "important", "all", "spam", "trash", "bin"];
          mapped.sort((a, b) => {
            const ia = FOLDER_ORDER.indexOf(a.id);
            const ib = FOLDER_ORDER.indexOf(b.id);
            return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
          });
          setFolders(mapped);
          const hasInbox = mapped.some((m) => m.id === "inbox");
          setActiveFolder(hasInbox ? "inbox" : mapped[0].id);
        }
      } catch {
        // Keep default folders if API is unavailable
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (mailboxId) {
      fetchEmails(mailboxId, activeFolder);
    }
  }, [mailboxId, activeFolder]);

  const folderMessages = messages.filter((m) => {
    if (activeFolder === "all") return m.folder !== "bin";
    if (activeFolder === "starred") return m.starred && m.folder !== "bin";
    return m.folder === activeFolder;
  });

  const filteredMessages = folderMessages.filter((m) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      m.sender.toLowerCase().includes(q) ||
      m.senderEmail.toLowerCase().includes(q) ||
      m.subject.toLowerCase().includes(q) ||
      m.preview.toLowerCase().includes(q)
    );
  });

  const totalPages = Math.max(1, Math.ceil(filteredMessages.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const visibleMessages = filteredMessages.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  const selectedMessage = messages.find((m) => m.id === selectedId) || null;

  const handleSelectEmail = async (id: string) => {
    setSelectedId(id);
    setSelectedDetail(null);
    setDetailLoading(true);
    const target = messages.find((m) => m.id === id);
    if (target?.unread) {
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, unread: false } : m))
      );
      mailboxApi.updateEmail(id, { isRead: true }).catch(() => {});
    }
    try {
      const detail = await mailboxApi.getEmailById(id, false);
      if (detail) {
        setSelectedDetail({
          bodyHtml: detail.bodyHtml || detail.html || detail.body,
          bodyText: detail.bodyText || detail.text || detail.snippet,
        });
      }
    } catch {
      // Fallback to list preview/body
    } finally {
      setDetailLoading(false);
    }
  };

  const toggleStar = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const target = messages.find((m) => m.id === id);
    const nextStarred = !target?.starred;
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, starred: nextStarred } : m))
    );
    mailboxApi.updateEmail(id, { isStarred: nextStarred }).catch(() => {});
  };

  const handleDeleteEmail = async (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setMessages((prev) => prev.filter((m) => m.id !== id));
    if (selectedId === id) setSelectedId(null);
    mailboxApi.deleteEmail(id).catch(() => {});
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
          {folders.map((folder) => {
            const Icon = getFolderIcon(folder.id);
            const active = activeFolder === folder.id;
            return (
              <button
                key={folder.id}
                type="button"
                onClick={() => {
                  setActiveFolder(folder.id);
                  setSelectedId(null);
                  setCurrentPage(1);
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
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-400">
                  {selectedMessage.time}
                </span>
                <button
                  type="button"
                  onClick={() => handleDeleteEmail(selectedMessage.id)}
                  aria-label="Delete email"
                  className="rounded-lg border border-red-500/30 bg-red-500/10 p-1.5 text-red-300 hover:border-red-500/60 hover:text-red-200 transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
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

            <div className="mt-5 flex-1 rounded-xl border border-white/10 bg-[#121622]/70 p-4 text-xs sm:text-sm leading-relaxed text-slate-200 overflow-auto">
              {detailLoading ? (
                <div className="flex items-center gap-2 text-slate-400">
                  <RefreshCw className="h-4 w-4 animate-spin text-[#CCFF00]" />
                  <span>Loading email content...</span>
                </div>
              ) : selectedDetail?.bodyHtml ? (
                <div
                  className="prose prose-invert max-w-none text-xs sm:text-sm"
                  dangerouslySetInnerHTML={{ __html: selectedDetail.bodyHtml }}
                />
              ) : (
                <div className="whitespace-pre-line">
                  {selectedDetail?.bodyText || selectedMessage.body}
                </div>
              )}
            </div>
          </div>
        ) : (
          <>
            {/* List Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-xs text-slate-300">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  aria-label="Select all messages"
                  className="h-3.5 w-3.5 rounded border-white/20 bg-transparent accent-[#CCFF00]"
                />
                <button
                  type="button"
                  onClick={() => fetchEmails(mailboxId, activeFolder)}
                  aria-label="Refresh"
                  className="p-1 text-slate-400 hover:text-white transition-colors"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${
                      emailsLoading ? "animate-spin text-[#CCFF00]" : ""
                    }`}
                  />
                </button>
                <span className="font-medium text-white">
                  All Messages ({filteredMessages.length})
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    placeholder="Search emails..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-40 sm:w-52 rounded-lg border border-white/10 bg-[#141824] py-1.5 pl-8 pr-2.5 text-xs text-white placeholder-slate-500 focus:border-[#2563EB] focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-1.5 text-slate-400">
                  <span>
                    {filteredMessages.length === 0
                      ? "0-0 of 0"
                      : `${startIndex + 1}-${Math.min(
                          startIndex + PAGE_SIZE,
                          filteredMessages.length
                        )} of ${filteredMessages.length}`}
                  </span>
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    aria-label="Previous page"
                    className="rounded p-1 hover:bg-white/10 hover:text-white disabled:opacity-40 disabled:pointer-events-none"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                    aria-label="Next page"
                    className="rounded p-1 hover:bg-white/10 hover:text-white disabled:opacity-40 disabled:pointer-events-none"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Email Rows with Horizontal Scroll */}
            <div className="overflow-x-auto">
              <div className="min-w-[540px] divide-y divide-white/10">
              {visibleMessages.length === 0 ? (
                <div className="py-16 text-center text-xs text-slate-400">
                  No messages in this folder.
                </div>
              ) : (
                visibleMessages.map((msg) => (
                  <div
                    key={msg.id}
                    onClick={() => handleSelectEmail(msg.id)}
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
                      <button
                        type="button"
                        onClick={(e) => handleDeleteEmail(msg.id, e)}
                        aria-label="Delete email"
                        className="rounded p-1 text-slate-500 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
              </div>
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
