import PaymentPage from "@/components/PaymentPage";

export default function PaymentPageStoryboard() {
  return (
    <div className="bg-black">
      <PaymentPage
        selectedTier="professional"
        onPayment={(paymentData) => console.log("Payment:", paymentData)}
      />
    </div>
  );
}
