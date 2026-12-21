import { Shield } from "lucide-react";

interface WorkspaceInfoCardProps {
  connectedCount: number;
  maxMailboxes: number;
  status: string;
  protocol: string;
  security: string;
}

/**
 * Displays user & workspace connection status, protocol, and security details.
 */
export default function WorkspaceInfoCard({
  connectedCount,
  maxMailboxes,
  status,
  protocol,
  security,
}: WorkspaceInfoCardProps) {
  const progressPercent = Math.min(
    100,
    Math.round((connectedCount / Math.max(1, maxMailboxes)) * 100)
  );

  return (
    <section className="rounded-2xl border border-white/10 bg-[#10131D]/90 p-5 shadow-[0_0_30px_rgba(0,0,0,0.35)] backdrop-blur-xl">
      <h2 className="text-[11px] font-semibold tracking-[0.16em] text-slate-400 uppercase">
        User &amp; Workspace Info
      </h2>

      <div className="mt-4 space-y-3">
        {/* Connected */}
        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#141824]/90 px-4 py-3">
          <div>
            <p className="text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase">
              Connected
            </p>
            <p className="mt-0.5 text-sm font-semibold text-white">
              {connectedCount} / {maxMailboxes} Mailboxes
            </p>
          </div>
          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[#CCFF00]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Status */}
        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#141824]/90 px-4 py-3">
          <div>
            <p className="text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase">
              Status
            </p>
            <p className="mt-0.5 text-sm font-semibold text-white">{status}</p>
          </div>
          <span className="h-2.5 w-2.5 rounded-full bg-[#CCFF00] shadow-[0_0_10px_#CCFF00]" />
        </div>

        {/* Protocol */}
        <div className="rounded-xl border border-white/10 bg-[#141824]/90 px-4 py-3">
          <p className="text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase">
            Protocol
          </p>
          <p className="mt-0.5 text-sm font-semibold text-white">{protocol}</p>
        </div>

        {/* Security */}
        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#141824]/90 px-4 py-3">
          <div>
            <p className="text-[10px] font-medium tracking-[0.14em] text-slate-400 uppercase">
              Security
            </p>
            <p className="mt-0.5 text-sm font-semibold text-white">{security}</p>
          </div>
          <Shield className="h-4 w-4 text-slate-400" />
        </div>
      </div>
    </section>
  );
}
