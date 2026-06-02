import { RouteGuard } from "@/components/auth/RouteGuard";
import { SetupWizard } from "@/components/setup/SetupWizard";

export default function Setup() {
  return (
    <RouteGuard requireAuth redirectIfSetupComplete="/dashboard">
      <SetupWizard />
    </RouteGuard>
  );
}