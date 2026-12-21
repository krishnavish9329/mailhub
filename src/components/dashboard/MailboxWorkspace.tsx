"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Check, 
  CheckCircle2,
  Loader2,
  Mail,
  Pencil,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { mailboxApi, MailboxItem } from "@/api/mailbox.api";
import ConnectGmailForm from "./ConnectGmailForm";
import WorkspaceInfoCard from "./WorkspaceInfoCard";

interface MailboxWorkspaceProps {
  defaultEmail: string;
}

export default function MailboxWorkspace({
  defaultEmail,
}: MailboxWorkspaceProps) {
  const [mailbox, setMailbox] = useState<MailboxItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState("");
  const [editLabel, setEditLabel] = useState<"Personal" | "Work">("Personal");
  const [busy, setBusy] = useState(false);

  const loadMailbox = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const list = await mailboxApi.getMailboxes();
      const first = list[0] || null;
      setMailbox(first);
      if (first) {
        setEditName(first.displayName || "");
        setEditLabel(first.label === "Work" ? "Work" : "Personal");
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load mailbox");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMailbox();
  }, [loadMailbox]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mailbox) return;
    setBusy(true);
    setError("");
    try {
      await mailboxApi.updateMailbox(mailbox.id, {
        displayName: editName.trim(),
        label: editLabel,
      });
      setEditing(false);
      await loadMailbox();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to update mailbox");
    } finally {
      setBusy(false);
    }
  };

  const handleVerify = async () => {
    if (!mailbox) return;
    setBusy(true);
    setError("");
    try {
      await mailboxApi.verifyMailbox(mailbox.id);
      await loadMailbox();
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Mailbox verification failed"
      );
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!mailbox) return;
    setBusy(true);
    setError("");
    try {
      await mailboxApi.deleteMailbox(mailbox.id);
      setMailbox(null);
      setEditing(false);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to delete mailbox");
    } finally {
      setBusy(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="h-6 w-6 animate-spin text-[#CCFF00]" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-6">
      <div className="lg:col-span-7">
        {!mailbox ? (
          <ConnectGmailForm defaultEmail={defaultEmail} />
        ) : (
          <section className="relative rounded-3xl border border-[#2563EB]/50 bg-gradient-to-b from-[#131826]/95 via-[#0E111A]/95 to-[#0B0D14]/95 p-5 sm:p-6 shadow-[0_0_50px_rgba(37,99,235,0.2)] backdrop-blur-xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 -top-px h-px bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent"
            />

            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2563EB]/60 bg-[#12151E]">
                  <Mail className="h-5 w-5 text-[#CCFF00]" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-semibold text-white">
                    {mailbox.displayName || "My Gmail"}
                  </h2>
                  <p className="text-xs text-slate-400">
                    {mailbox.emailAddress}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                <span>{mailbox.isVerified ? "Verified" : "Connected"}</span>
              </span>
            </div>

            {error && (
              <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-400">
                {error}
              </div>
            )}

            {editing ? (
              <form onSubmit={handleUpdate} className="mt-5 space-y-3">
                <div>
                  <label
                    htmlFor="edit-display-name"
                    className="mb-1 block text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase"
                  >
                    Display Name
                  </label>
                  <input
                    id="edit-display-name"
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#181C26]/90 px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-[#2563EB] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="mb-1.5 block text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase">
                    Label
                  </span>
                  <div className="flex items-center gap-2">
                    {(["Personal", "Work"] as const).map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setEditLabel(item)}
                        className={`rounded-full px-3.5 py-1 text-xs font-medium transition-colors ${
                          editLabel === item
                            ? "border border-[#CCFF00]/70 bg-[#CCFF00]/10 text-[#CCFF00]"
                            : "border border-white/15 bg-white/[0.03] text-slate-300 hover:border-white/30"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.03] py-2.5 text-xs font-semibold text-slate-300 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                    <span>CANCEL</span>
                  </button>
                  <button
                    type="submit"
                    disabled={busy}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#CCFF00] py-2.5 text-xs font-bold tracking-wider text-[#0A0B10] hover:bg-[#d8ff33] disabled:opacity-60"
                  >
                    {busy ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <>
                        <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                        <span>SAVE CHANGES</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/10 bg-[#141824]/90 px-3.5 py-2.5">
                    <p className="text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase">
                      Provider
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm font-semibold text-white">
                      Gmail (IMAP/SMTP)
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#141824]/90 px-3.5 py-2.5">
                    <p className="text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase">
                      Label
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm font-semibold text-[#CCFF00]">
                      {mailbox.label || "Personal"}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-[11px] text-slate-400">
                  1 of 1 mailbox slot active. Delete this mailbox to connect a
                  different Gmail account.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {!mailbox.isVerified && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={handleVerify}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#CCFF00] px-4 py-2.5 text-xs font-bold tracking-wider text-[#0A0B10] hover:bg-[#d8ff33] disabled:opacity-60"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      <span>VERIFY</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setEditing(true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-[#2563EB] hover:text-white transition-colors"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>EDIT</span>
                  </button>

                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleDelete}
                    className="inline-flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs font-semibold text-red-300 hover:border-red-500/60 hover:text-red-200 disabled:opacity-60 transition-colors"
                  >
                    {busy ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Trash2 className="h-3.5 w-3.5" />
                    )}
                    <span>DELETE MAILBOX</span>
                  </button>
                </div>
              </>
            )}
          </section>
        )}
      </div>

      <div className="lg:col-span-5">
        <WorkspaceInfoCard
          connectedCount={mailbox ? 1 : 0}
          maxMailboxes={1}
          status={
            mailbox
              ? mailbox.isVerified
                ? "Verified & Active"
                : "Connected"
              : "Ready to Connect"
          }
          protocol="IMAP / SMTP"
          security="AES-256-GCM"
        />
      </div>
    </div>
  );
}
