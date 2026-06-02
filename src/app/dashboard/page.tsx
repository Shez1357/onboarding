import { RouteGuard } from "@/components/auth/RouteGuard";
import { DashboardPage } from "@/components/dashboard/DashboardPage";

export default function Dashboard() {
  return (
    <RouteGuard requireAuth requireSetupComplete>
      <DashboardPage />
    </RouteGuard>
  );
}