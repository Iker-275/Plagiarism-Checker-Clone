import { QuantitySelector } from "./QuantitySelector";
import { PricingGrid } from "./PricingGrid";
import { OrderSummary } from "./OrderSummary";
import { PaymentButton } from "./HeroPayment";
import CheckoutDetails from "./CheckoutDetails";


function CheckoutCard() {
  return (
    <div className="relative bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-2xl">

      <CheckoutDetails />
      <QuantitySelector />

      <PricingGrid />

      <OrderSummary />

      <PaymentButton title="Buy Now" />



    </div>
  );
}

export { CheckoutCard }