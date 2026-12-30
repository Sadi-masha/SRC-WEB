import { redirect } from "next/navigation";
import { VaultLoginForm } from "@/components/vault/VaultLoginForm";
import { getAdminSession } from "@/lib/supabase/auth";

export const metadata = {
  title: "Sign In — SRC Vault",
  robots: { index: false, follow: false },
};

export default async function VaultLoginPage() {
  const session = await getAdminSession();
  if (session) {
    redirect("/src-vault");
  }
  return <VaultLoginForm />;
}
