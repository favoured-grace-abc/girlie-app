import { useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { paymentAPI, bookingAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";

const PAYSTACK_KEY =
  import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || "pk_test_xxxxxxxxxxxxx";
const FLW_PUBLIC_KEY =
  import.meta.env.VITE_FLW_PUBLIC_KEY || "FLWPUBK_TEST-xxxxxxxxxxxxx";

const loadScript = (src) =>
  new Promise((resolve) => {
    const existing = document.querySelector(`script[src="${src}"]`);

    if (existing) {
      if (existing.dataset.loaded === "true") return resolve(true);
      existing.addEventListener("load", () => resolve(true), { once: true });
      existing.addEventListener("error", () => resolve(false), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => {
      script.dataset.loaded = "true";
      resolve(true);
    };
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const bookingForm = location.state?.booking;
  const amount = location.state?.amount || 25000;
  const createdBookingRef = useRef(null);

  const [method, setMethod] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!bookingForm) {
    navigate("/");
    return null;
  }

  const createBookingIfNeeded = async () => {
    if (createdBookingRef.current) return createdBookingRef.current;
    // bookingForm has serviceId (form data) — create the real booking
    const booking = await bookingAPI.createBooking({
      serviceId: bookingForm.serviceId,
      date: bookingForm.date,
      time: bookingForm.time,
      type: bookingForm.type,
      location: bookingForm.location,
      notes: bookingForm.notes,
    });
    createdBookingRef.current = booking;
    return booking;
  };

  const handleCashPayment = async () => {
    setLoading(true);
    setError("");
    try {
      const booking = await createBookingIfNeeded();
      navigate("/booking-confirmation", {
        state: { booking, paymentMethod: "cash", status: "pending" },
      });
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handlePaystackPayment = async () => {
    setLoading(true);
    setError("");
    try {
      const booking = await createBookingIfNeeded();

      const result = await paymentAPI.initializePayment({
        bookingId: booking._id,
        amount,
        paymentMethod: "paystack",
      });

      const loaded = await loadScript("https://js.paystack.co/v1/inline.js");
      if (!loaded || !window.PaystackPop) {
        setError("Failed to load payment gateway. Please try again.");
        setLoading(false);
        return;
      }

      const paystackHandler = window.PaystackPop.setup({
        key: PAYSTACK_KEY,
        email: user?.email || "customer@example.com",
        amount: amount * 100,
        ref: result.reference,
        metadata: {
          paymentId: result.payment._id,
          bookingId: booking._id,
        },
        onClose: () => {
          setLoading(false);
        },
        callback: async (response) => {
          try {
            await paymentAPI.verifyPayment({ reference: response.reference });
            navigate("/booking-confirmation", {
              state: {
                booking,
                paymentMethod: "paystack",
                status: "success",
                reference: response.reference,
              },
            });
          } catch {
            setError("Payment verification failed. Please contact support.");
            setLoading(false);
          }
        },
      });
      paystackHandler.openIframe();
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleFlutterwavePayment = async () => {
    setLoading(true);
    setError("");
    try {
      const booking = await createBookingIfNeeded();

      const result = await paymentAPI.initializeFlutterwave({
        bookingId: booking._id,
        amount,
      });

      const loaded = await loadScript("https://checkout.flutterwave.com/v3.js");
      if (!loaded) {
        setError("Failed to load payment gateway. Please try again.");
        setLoading(false);
        return;
      }

      window.FlutterwaveCheckout({
        public_key: FLW_PUBLIC_KEY,
        tx_ref: result.tx_ref,
        amount,
        currency: "NGN",
        payment_options: "card,ussd,banktransfer,account",
        customer: {
          email: user?.email || "customer@example.com",
          name: user?.name || "Customer",
        },
        callback: async (response) => {
          if (
            response.status === "completed" ||
            response.status === "successful"
          ) {
            try {
              await paymentAPI.verifyFlutterwave({
                transaction_id: response.transaction_id,
              });
              navigate("/booking-confirmation", {
                state: {
                  booking,
                  paymentMethod: "flutterwave",
                  status: "success",
                  reference: response.transaction_id,
                },
              });
            } catch {
              setError("Payment verification failed. Please contact support.");
              setLoading(false);
            }
          } else {
            setError("Payment was not completed.");
            setLoading(false);
          }
        },
        onclose: () => {
          setLoading(false);
        },
      });
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handlePayment = async () => {
    if (method === "cash") {
      await handleCashPayment();
    } else if (method === "paystack") {
      await handlePaystackPayment();
    } else if (method === "flutterwave") {
      await handleFlutterwavePayment();
    } else {
      setError("Please select a payment method");
    }
  };

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Payment</h1>

      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="font-semibold text-gray-800 mb-4">Order Summary</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Service Fee</span>
            <span>₦{amount.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Service Type</span>
            <span className="capitalize">{bookingForm.type}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Date</span>
            <span>{bookingForm.date}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Time</span>
            <span>{bookingForm.time}</span>
          </div>
          <div className="border-t pt-2 flex justify-between font-semibold text-lg">
            <span>Total</span>
            <span className="text-pink-500">₦{amount.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4">
        <h2 className="font-semibold text-gray-800">Payment Method</h2>

        {[
          {
            value: "paystack",
            label: "Paystack",
            desc: "Card, USSD, Bank Transfer",
          },
          {
            value: "flutterwave",
            label: "Flutterwave",
            desc: "Card, USSD, Bank Transfer, Account",
          },
          { value: "cash", label: "Cash Payment", desc: "Pay on service day" },
        ].map((m) => (
          <button
            key={m.value}
            onClick={() => setMethod(m.value)}
            className={`w-full p-4 rounded-xl border-2 text-left flex items-center gap-3 ${
              method === m.value
                ? "border-pink-500 bg-pink-50"
                : "border-gray-200"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                method === m.value ? "border-pink-500" : "border-gray-300"
              }`}
            >
              {method === m.value && (
                <div className="w-3 h-3 rounded-full bg-pink-500" />
              )}
            </div>
            <div>
              <span className="font-medium block">{m.label}</span>
              <span className="text-xs text-gray-400">{m.desc}</span>
            </div>
          </button>
        ))}
      </div>

      <button
        onClick={handlePayment}
        disabled={!method || loading}
        className="w-full bg-pink-500 text-white py-4 rounded-xl font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-pink-600"
      >
        {loading
          ? "Processing..."
          : method === "cash"
            ? "Place Order"
            : "Pay Now"}
      </button>
    </div>
  );
};

export default Payment;
