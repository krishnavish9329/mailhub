import DashboardShell from "@/components/dashboard/DashboardShell";
import MailboxClient from "@/components/mailbox/MailboxClient";

export default async function MailboxPage() {
  const user = {
    name: "John M Doe",
    handle: "@Krishna",
    email: "Krishna.toss.it@gmail.com",
  };

  return (
    <DashboardShell
      title="Unified Mailbox"
      subtitle="Read, organize, and send Gmail messages"
      user={user}
    >
      <MailboxClient userEmail={user.email.toLowerCase()} />
    </DashboardShell>
  );
}
