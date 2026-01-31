import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { FormEvent, useEffect, useState, useContext } from "react";
import { ImSpinner9 } from "react-icons/im";
import { AuthContext } from "../../../Providers/AuthProvider";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

// Stripe Test Card Numbers
const STRIPE_TEST_CARDS = {
  success: "4242 4242 4242 4242",
  decline: "4000 0000 0000 0002",
  requiresAuth: "4000 0025 0000 3155",
};

const CheckoutForm = ({ closeModal, totalAmountToBePaid, coinAmount }: any) => {
  const { user }: any = useContext(AuthContext);
  const [axiosSecure] = useAxiosSecure();
  const stripe = useStripe();
  const elements = useElements();
  const [cardError, setCardError] = useState<string>("");
  const [clientSecret, setClientSecret] = useState("");
  const [processing, setProcessing] = useState(false);
  const [showTestCards, setShowTestCards] = useState(false);

  // Generate client secret with proper error handling
  useEffect(() => {
    if (totalAmountToBePaid > 0) {
      axiosSecure
        .post("/payment/create-payment-intent", { 
          price: totalAmountToBePaid 
        })
        .then((res) => {
          if (res.data?.clientSecret) {
            setClientSecret(res.data.clientSecret);
          } else {
            setCardError("Failed to initialize payment. Please try again.");
          }
        })
        .catch((error) => {
          console.error("Payment initialization error:", error);
          setCardError("Failed to connect to payment server.");
        });
    }
  }, [totalAmountToBePaid, axiosSecure]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCardError(""); // Clear previous errors

    if (!stripe || !elements) {
      setCardError("Payment system not loaded. Please refresh the page.");
      return;
    }

    if (!clientSecret) {
      setCardError("Payment not initialized. Please try again.");
      return;
    }

    const card = elements.getElement(CardElement);

    if (!card) {
      setCardError("Card information not found.");
      return;
    }

    setProcessing(true);

    try {
      // Confirm payment with enhanced security
      const { paymentIntent, error: confirmError } =
        await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: card,
            billing_details: {
              name: user?.displayName || "Unknown",
              email: user?.email || "anonymous@example.com",
            },
          },
        });

      if (confirmError) {
        console.error("Payment confirmation error:", confirmError);
        setCardError(confirmError.message || "Payment failed. Please try again.");
        setProcessing(false);
        return;
      }

      if (paymentIntent?.status === "succeeded") {
        // Save payment info in database
        const paymentInfo = {
          amount: parseFloat(totalAmountToBePaid),
          name: user?.displayName || "Unknown",
          email: user?.email || "anonymous@example.com",
          transactionId: paymentIntent.id,
          date: new Date().toISOString(),
        };

        try {
          const paymentResponse = await axiosSecure.post(
            "/payment/payment-info",
            { paymentInfo }
          );

          if (paymentResponse.data?.insertedId) {
            // Update user score in database
            await axiosSecure.patch(`/users/user/${user?.email}`, {
              score: coinAmount,
            });

            // Show success message (toast)
            alert("Payment successful! Your coins have been added.");
            closeModal();
          } else {
            throw new Error("Failed to save payment information");
          }
        } catch (dbError) {
          console.error("Database error:", dbError);
          setCardError("Payment succeeded but failed to update account. Please contact support.");
        }
      }
    } catch (error: any) {
      console.error("Payment error:", error);
      setCardError(error.message || "An unexpected error occurred.");
    } finally {
      setProcessing(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert(`Copied: ${text}`);
  };

  return (
    <div className="p-4">
      {/* Test Card Info Section */}
      <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
        <button
          type="button"
          onClick={() => setShowTestCards(!showTestCards)}
          className="text-sm font-semibold text-yellow-800 hover:text-yellow-900 flex items-center gap-2"
        >
          🧪 Test Mode - Click for Test Card Numbers
          <span className="text-xs">{showTestCards ? "▼" : "▶"}</span>
        </button>
        
        {showTestCards && (
          <div className="mt-2 space-y-2 text-sm">
            <div className="flex justify-between items-center bg-white p-2 rounded">
              <div>
                <strong>Success Card:</strong> {STRIPE_TEST_CARDS.success}
              </div>
              <button
                type="button"
                onClick={() => copyToClipboard(STRIPE_TEST_CARDS.success)}
                className="text-blue-600 hover:text-blue-800 text-xs px-2 py-1 border rounded"
              >
                Copy
              </button>
            </div>
            <div className="text-xs text-gray-600 pl-2">
              • CVC: Any 3 digits (e.g., 123)
              <br />
              • Expiry: Any future date (e.g., 12/34)
              <br />
              • ZIP: Any 5 digits (e.g., 12345)
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <p className="pt-2 font-bold mb-3">আপনার কার্ডের তথ্য দিনঃ</p>
        
        <div className="mb-4 p-3 border border-gray-300 rounded-md">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: "16px",
                  color: "#424770",
                  "::placeholder": {
                    color: "#aab7c4",
                  },
                },
                invalid: {
                  color: "#9e2146",
                },
              },
            }}
          />
        </div>

        {cardError && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-700 text-sm">{cardError}</p>
          </div>
        )}

        <div className="flex justify-between gap-3 mt-6">
          <button
            type="button"
            onClick={closeModal}
            disabled={processing}
            className="bg-red-200 px-5 py-2 rounded-md hover:bg-red-400 duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!stripe || processing || !clientSecret}
            className="bg-green-200 px-5 py-2 rounded-md hover:bg-green-400 duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {processing ? (
              <>
                <ImSpinner9 className="animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              `Pay $${totalAmountToBePaid}`
            )}
          </button>
        </div>
      </form>

      {/* Security Notice */}
      <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
        <p className="text-xs text-blue-800">
          🔒 <strong>Secure Payment:</strong> All transactions are encrypted and secure. 
          This is a test environment - use test card numbers only.
        </p>
      </div>
    </div>
  );
};

export default CheckoutForm;