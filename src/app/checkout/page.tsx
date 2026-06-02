import { RouteGuard } from "@/components/auth/RouteGuard";
import { CheckoutPage } from "@/components/checkout/CheckoutPage";

export default function Checkout() {
  return (
    <RouteGuard redirectIfAuthed="/setup">
      <CheckoutPage />
    </RouteGuard>
  );
}