import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { VaultShell } from "@/components/vault/VaultShell";
import { getAdminSession } from "@/lib/supabase/auth";

export const metadata = {
  title: "SRC Vault — Control Panel",
  robots: { index: false, follow: false },
};

export default async function VaultProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/src-vault/login");
  }

  const [pendingRes, unreadRes] = await Promise.all([
    session.supabase
      .from("membership_applications")
      .select("id", { count: "exact", head: true })
      .eq("status", "pending"),
    session.supabase
      .from("contact_inquiries")
      .select("id", { count: "exact", head: true })
      .eq("status", "unread"),
  ]);

  const unreadInboxCount = (pendingRes.count ?? 0) + (unreadRes.count ?? 0);

  return (
    <VaultShell
      adminName={session.admin.displayName}
      adminEmail={session.admin.email}
      adminUsername={session.admin.username}
      unreadInboxCount={unreadInboxCount}
    >
      {children}
    </VaultShell>
  );
}
