import { AuthGuard } from "@/components/dashboard/AuthGuard";

export default function ProtectedDashboardLayout({ children }: { children: React.ReactNode }) {
  return <AuthGuard>{children}</AuthGuard>;
}
