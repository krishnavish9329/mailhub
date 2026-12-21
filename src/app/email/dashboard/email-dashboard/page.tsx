import DashboardShell from "@/components/dashboard/DashboardShell";
import MailboxWorkspace from "@/components/dashboard/MailboxWorkspace";

export default async function EmailDashboardPage() {
  const user = {
    name: "John M Doe",
    handle: "@Krishna",
    email: "Krishna.toss.it@gmail.com",
  };

  return (
    <DashboardShell
      title="Mailbox Dashboard"
      subtitle="Overview & Gmail Mailbox Setup Information"
      user={user}
    >
      <MailboxWorkspace defaultEmail={user.email.toLowerCase()} />
    </DashboardShell>
  );
}
