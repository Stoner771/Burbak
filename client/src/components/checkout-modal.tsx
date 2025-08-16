import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Product, ProductSubscription } from "@shared/schema";

interface CheckoutModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

const orderFormSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerPhone: z.string().min(10, "Phone number must be at least 10 digits"),
  customerEmail: z.string().email("Please enter a valid email address"),
  paymentScreenshot: z.any().refine((file) => file?.length > 0, "Payment screenshot is required")
});

type OrderFormData = z.infer<typeof orderFormSchema>;

// QR code mapping for different prices
const qrCodes: Record<number, string> = {
  299: "/api/qr/299.png",
  399: "/api/qr/399.png", 
  499: "/api/qr/499.png",
  699: "/api/qr/699.png",
  799: "/api/qr/799.png",
  999: "/api/qr/999.png",
  1299: "/api/qr/1299.png",
  1499: "/api/qr/1499.png",
  1999: "/api/qr/1999.png",
  2499: "/api/qr/2499.png",
  2999: "/api/qr/2999.png",
  3999: "/api/qr/3999.png",
  4999: "/api/qr/4999.png",
  5999: "/api/qr/5999.png"
};

export function CheckoutModal({ product, isOpen, onClose }: CheckoutModalProps) {
  const [selectedSubscription, setSelectedSubscription] = useState<ProductSubscription | null>(
    product.subscriptions.length === 1 ? product.subscriptions[0] : null
  );
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const { toast } = useToast();

  const form = useForm<OrderFormData>({
    resolver: zodResolver(orderFormSchema),
    defaultValues: {
      customerName: "",
      customerPhone: "",
      customerEmail: "",
      paymentScreenshot: undefined
    }
  });

  const submitOrderMutation = useMutation({
    mutationFn: async (orderData: FormData) => {
      const response = await apiRequest("POST", "/api/orders", orderData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Order submitted successfully",
        description: "We will verify your payment and send you the download links within 24 hours. Thank you for choosing AZRON Cheats!"
      });
      onClose();
      form.reset();
      setUploadedFile(null);
      setSelectedSubscription(product.subscriptions.length === 1 ? product.subscriptions[0] : null);
    },
    onError: (error) => {
      toast({
        title: "Error submitting order",
        description: "There was an error submitting your order. Please try again or contact support.",
        variant: "destructive"
      });
      console.error("Order submission error:", error);
    }
  });

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      form.setValue("paymentScreenshot", event.target.files);
    }
  };

  const handleSubmit = (data: OrderFormData) => {
    if (!selectedSubscription) {
      toast({
        title: "Please select a subscription option",
        variant: "destructive"
      });
      return;
    }

    const formData = new FormData();
    formData.append("productName", product.name);
    formData.append("duration", selectedSubscription.duration);
    formData.append("price", selectedSubscription.price.toString());
    formData.append("customerName", data.customerName);
    formData.append("customerPhone", data.customerPhone);
    formData.append("customerEmail", data.customerEmail);
    
    if (uploadedFile) {
      formData.append("paymentScreenshot", uploadedFile);
    }

    submitOrderMutation.mutate(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm">
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="bg-card-bg rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-electric-blue/30">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-orbitron font-bold text-electric-blue" data-testid="text-modal-title">
              {product.name}
            </h3>
            <Button
              variant="ghost"
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
              data-testid="button-close-modal"
            >
              <X className="w-6 h-6" />
            </Button>
          </div>

          {/* Subscription Options */}
          {product.subscriptions.length > 1 && (
            <div className="mb-8">
              <h4 className="text-lg font-semibold mb-4">Select Duration:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {product.subscriptions.map((subscription, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedSubscription(subscription)}
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                      selectedSubscription?.duration === subscription.duration
                        ? "border-electric-blue bg-electric-blue/10"
                        : "border-gray-600 hover:border-electric-blue"
                    }`}
                    data-testid={`button-subscription-${subscription.duration.replace(/\s+/g, '-').toLowerCase()}`}
                  >
                    <div className="text-center">
                      <div className="text-lg font-bold text-electric-blue">₹{subscription.price}</div>
                      <div className="text-sm text-gray-400">{subscription.duration}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Payment Instructions */}
          <div className="mb-8 p-6 bg-dark-bg rounded-xl border border-electric-blue/20">
            <h4 className="text-lg font-semibold mb-4 text-electric-blue">Payment Instructions:</h4>
            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-300">
              <li>Select your preferred subscription duration above</li>
              <li>Scan the QR code with any UPI app (GPay, PhonePe, Paytm, etc.)</li>
              <li>Pay the exact amount shown</li>
              <li>Take a screenshot of the successful payment</li>
              <li>Upload the screenshot and fill your details below</li>
              <li>Submit the form to complete your order</li>
            </ol>
          </div>

          {/* QR Code Display */}
          {selectedSubscription && (
            <div className="mb-8 text-center">
              <div className="bg-white p-4 rounded-xl inline-block">
                <img 
                  src={qrCodes[selectedSubscription.price]}
                  alt="Payment QR Code" 
                  className="w-48 h-48 mx-auto"
                  data-testid="img-qr-code"
                  onError={(e) => {
                    console.error(`QR code not found for price: ${selectedSubscription.price}`);
                    e.currentTarget.src = "/api/qr/299.png"; // fallback to lowest price QR
                  }}
                />
              </div>
              <p className="text-electric-blue font-semibold mt-4" data-testid="text-payment-amount">
                Pay ₹{selectedSubscription.price} via UPI
              </p>
            </div>
          )}

          {/* Order Form */}
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <div>
              <Label htmlFor="customerName" className="block text-sm font-medium mb-2">
                Full Name *
              </Label>
              <Input
                id="customerName"
                {...form.register("customerName")}
                className="w-full px-4 py-3 bg-dark-bg border border-gray-600 rounded-lg focus:border-electric-blue focus:outline-none transition-colors"
                placeholder="Enter your full name"
                data-testid="input-customer-name"
              />
              {form.formState.errors.customerName && (
                <p className="text-red-400 text-sm mt-1">{form.formState.errors.customerName.message}</p>
              )}
            </div>
            
            <div>
              <Label htmlFor="customerPhone" className="block text-sm font-medium mb-2">
                Phone Number *
              </Label>
              <Input
                id="customerPhone"
                type="tel"
                {...form.register("customerPhone")}
                className="w-full px-4 py-3 bg-dark-bg border border-gray-600 rounded-lg focus:border-electric-blue focus:outline-none transition-colors"
                placeholder="Enter your phone number"
                data-testid="input-customer-phone"
              />
              {form.formState.errors.customerPhone && (
                <p className="text-red-400 text-sm mt-1">{form.formState.errors.customerPhone.message}</p>
              )}
            </div>
            
            <div>
              <Label htmlFor="customerEmail" className="block text-sm font-medium mb-2">
                Email Address *
              </Label>
              <Input
                id="customerEmail"
                type="email"
                {...form.register("customerEmail")}
                className="w-full px-4 py-3 bg-dark-bg border border-gray-600 rounded-lg focus:border-electric-blue focus:outline-none transition-colors"
                placeholder="Enter your email address"
                data-testid="input-customer-email"
              />
              {form.formState.errors.customerEmail && (
                <p className="text-red-400 text-sm mt-1">{form.formState.errors.customerEmail.message}</p>
              )}
            </div>
            
            <div>
              <Label htmlFor="paymentScreenshot" className="block text-sm font-medium mb-2">
                Payment Screenshot *
              </Label>
              <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center hover:border-electric-blue transition-colors">
                <input
                  type="file"
                  id="paymentScreenshot"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  data-testid="input-payment-screenshot"
                />
                <div onClick={() => document.getElementById('paymentScreenshot')?.click()} className="cursor-pointer">
                  <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-400">Click to upload or drag and drop</p>
                  <p className="text-sm text-gray-500 mt-2">PNG, JPG or JPEG (Max 10MB)</p>
                </div>
                {uploadedFile && (
                  <div className="mt-4 text-electric-blue" data-testid="text-uploaded-filename">
                    Selected: {uploadedFile.name}
                  </div>
                )}
              </div>
              {form.formState.errors.paymentScreenshot && (
                <p className="text-red-400 text-sm mt-1">
                  {typeof form.formState.errors.paymentScreenshot.message === 'string' 
                    ? form.formState.errors.paymentScreenshot.message 
                    : 'Payment screenshot is required'}
                </p>
              )}
            </div>
            
            <Button
              type="submit"
              disabled={submitOrderMutation.isPending}
              className="w-full bg-gradient-to-r from-electric-blue to-cyan-bright text-white font-bold py-4 rounded-lg hover:shadow-lg hover:shadow-electric-blue/50 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              data-testid="button-submit-order"
            >
              {submitOrderMutation.isPending ? "Submitting..." : "Complete Order"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
