"use client";

import React, { useEffect, useState } from "react";
import { Check, Loader2, Mail, Pencil, Trash2, X } from "lucide-react";
import { mailboxApi, MailboxItem } from "@/api/mailbox.api";

export default function ConnectedMailboxesList() {
  const [mailboxes, setMailboxes] = useState<MailboxItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editLabel, setEditLabel] = useState<"Personal" | "Work">("Personal");
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadMailboxes = async () => {
    setLoading(true);
    setError("");
    try {
      const list = await mailboxApi.getMailboxes();
      setMailboxes(list);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load mailboxes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMailboxes();
  }, []);

  const startEdit = (item: MailboxItem) => {
    setEditingId(item.id);
    setEditName(item.displayName || "");
    setEditLabel(item.label === "Work" ? "Work" : "Personal");
  };

  const handleUpdate = async (id: string) => {
    setBusyId(id);
    try {
      await mailboxApi.updateMailbox(id, {
        displayName: editName.trim(),
        label: editLabel,
      });
      setEditingId(null);
      await loadMailboxes();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to update mailbox");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    try {
      await mailboxApi.deleteMailbox(id);
      setMailboxes((prev) => prev.filter((m) => m.id !== id));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to delete mailbox");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section
      id="mailboxes"
      className="mt-6 rounded-2xl border border-white/10 bg-[#10131D]/90 p-5 shadow-[0_0_30px_rgba(0,0,0,0.35)] backdrop-blur-xl"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-[11px] font-semibold tracking-[0.16em] text-slate-400 uppercase">
          Connected Mailboxes
        </h2>
        <button
          type="button"
          onClick={loadMailboxes}
          className="text-[11px] font-medium text-[#CCFF00] hover:underline"
        >
          Refresh
        </button>
      </div>

      {error && (
        <div className="mt-3 rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-400">
          {error}
        </div>
      )}

      {loading ? (
        <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
          <Loader2 className="h-4 w-4 animate-spin text-[#CCFF00]" />
          <span>Loading mailboxes...</span>
        </div>
      ) : mailboxes.length === 0 ? (
        <p className="mt-4 text-xs text-slate-400">
          No mailboxes connected yet.
        </p>
      ) : (
        <div className="mt-4 space-y-2.5">
          {mailboxes.map((item) => {
            const isEditing = editingId === item.id;
            const isBusy = busyId === item.id;

            return (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#141824]/90 px-4 py-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#2563EB]/40 bg-[#12151E]">
                    <Mail className="h-4 w-4 text-[#CCFF00]" />
                  </div>
                  <div className="min-w-0">
                    {isEditing ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="rounded-lg border border-white/15 bg-[#181C26] px-2.5 py-1 text-xs text-white focus:border-[#2563EB] focus:outline-none"
                        />
                        <select
                          value={editLabel}
                          onChange={(e) =>
                            setEditLabel(
                              e.target.value === "Work" ? "Work" : "Personal"
                            )
                          }
                          className="rounded-lg border border-white/15 bg-[#181C26] px-2 py-1 text-xs text-white focus:border-[#2563EB] focus:outline-none"
                        >
                          <option value="Personal">Personal</option>
                          <option value="Work">Work</option>
                        </select>
                      </div>
                    ) : (
                      <>
                        <p className="truncate text-xs sm:text-sm font-semibold text-white">
                          {item.displayName || item.emailAddress}
                        </p>
                        <p className="truncate text-[11px] text-slate-400">
                          {item.emailAddress} · {item.label || "Personal"}
                        </p>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  {isEditing ? (
                    <>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleUpdate(item.id)}
                        aria-label="Save mailbox"
                        className="rounded-lg bg-[#CCFF00] p-1.5 text-[#0A0B10] hover:bg-[#d8ff33] disabled:opacity-60"
                      >
                        {isBusy ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Check className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        aria-label="Cancel edit"
                        className="rounded-lg border border-white/15 p-1.5 text-slate-300 hover:text-white"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => startEdit(item)}
                        aria-label="Edit mailbox"
                        className="rounded-lg border border-white/15 p-1.5 text-slate-300 hover:border-[#2563EB] hover:text-white transition-colors"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleDelete(item.id)}
                        aria-label="Delete mailbox"
                        className="rounded-lg border border-white/15 p-1.5 text-slate-300 hover:border-red-500/60 hover:text-red-400 disabled:opacity-60 transition-colors"
                      >
                        {isBusy ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
