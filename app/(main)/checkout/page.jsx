"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, CreditCard, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { processDemoPurchase } from "@/actions/purchase";
import { PACKAGES } from "@/lib/packages";
import { toast } from "sonner";

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const packageId = searchParams.get("package");
  const pkg = PACKAGES[packageId];

  const [loading, setLoading] = useState(false);

  if (!pkg) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="border-red-900/30 p-8 text-center">
          <AlertCircle className="h-12 w-12 text-red-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Invalid Package</h2>
          <p className="text-muted-foreground mb-4">Please select a valid plan from the pricing page.</p>
          <Button asChild variant="outline">
            <Link href="/pricing">View Plans</Link>
          </Button>
        </Card>
      </div>
    );
  }

  const handlePurchase = async () => {
    setLoading(true);
    try {
      const result = await processDemoPurchase(packageId);
      toast.success(`🎉 Purchase successful! ${result.creditsAdded} credit(s) added.`);
      router.push(
        `/purchase-success?package=${pkg.id}&credits=${result.creditsAdded}&balance=${result.newBalance}&txId=${result.transactionId}`
      );
    } catch (err) {
      toast.error(err.message || "Purchase failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-2xl">
      {/* Back link */}
      <Link
        href="/pricing"
        className="flex items-center text-muted-foreground hover:text-white transition-colors mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Pricing
      </Link>

      <h1 className="text-3xl font-bold text-white mb-8">Checkout</h1>

      <div className="space-y-6">
        {/* Order Summary */}
        <Card className="border-emerald-900/30 bg-gradient-to-b from-emerald-950/30 to-transparent">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-emerald-400" />
              Order Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Plan</span>
              <span className="text-white font-semibold">{pkg.name}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Consultation Credits</span>
              <Badge className="bg-emerald-900/40 text-emerald-300 border border-emerald-700/40">
                {pkg.credits} Credit{pkg.credits > 1 ? "s" : ""}
              </Badge>
            </div>
            <Separator className="bg-emerald-900/30" />
            <div className="flex justify-between items-center text-lg">
              <span className="text-white font-bold">Total</span>
              <span className="text-emerald-400 font-bold text-2xl">₹{pkg.price}</span>
            </div>
          </CardContent>
        </Card>

        {/* Payment Method */}
        <Card className="border-emerald-900/30">
          <CardHeader>
            <CardTitle className="text-white text-base">Payment Method</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-emerald-900/20 border border-emerald-700/30">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              <div>
                <p className="text-white font-medium text-sm">Demo Payment</p>
                <p className="text-muted-foreground text-xs">Simulated secure transaction</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Demo notice */}
        <div className="flex gap-2 items-start p-4 rounded-lg bg-yellow-900/10 border border-yellow-700/20">
          <AlertCircle className="h-4 w-4 text-yellow-400 mt-0.5 flex-shrink-0" />
          <p className="text-yellow-300 text-sm">
            <strong>Demo Mode:</strong> This is a simulated transaction. No real money will be charged and no actual payment gateway is used.
          </p>
        </div>

        {/* CTA */}
        <Button
          onClick={handlePurchase}
          disabled={loading}
          className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-base"
        >
          {loading ? "Processing..." : `Complete Demo Purchase — ₹${pkg.price}`}
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          By completing this purchase you agree to our Terms of Service. No real payment is processed.
        </p>
      </div>
    </div>
  );
}
