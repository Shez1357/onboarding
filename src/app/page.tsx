import { RouteGuard } from "@/components/auth/RouteGuard";
import { LandingPage } from "@/components/landing/LandingPage";

export default function Home() {
  return (
    <RouteGuard redirectIfAuthed="/setup">
      <LandingPage />
    </RouteGuard>
  );
}