import Link from "next/link";
import { CheckCircle, CreditCard, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PACKAGES } from "@/lib/packages";

export default async function PurchaseSuccessPage({ searchParams }) {
  const { package: pkgId, credits, balance, txId } = await searchParams;
  const pkg = PACKAGES[pkgId];

  return (
    <div className="container mx-auto px-4 py-16 max-w-lg text-center">
      {/* Success icon */}
      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 rounded-full bg-emerald-900/30 border border-emerald-700/40 flex items-center justify-center">
          <CheckCircle className="h-10 w-10 text-emerald-400" />
        </div>
      </div>

      <h1 className="text-3xl font-bold text-white mb-2">Payment Successful!</h1>
      <p className="text-muted-foreground mb-8">
        Demo purchase completed successfully. No actual payment was made.
      </p>

      {/* Details card */}
      <Card className="border-emerald-900/30 bg-gradient-to-b from-emerald-950/30 to-transparent mb-6 text-left">
        <CardContent className="p-6 space-y-4">
          {pkg && (
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Plan Purchased</span>
              <span className="text-white font-semibold">{pkg.name}</span>
            </div>
          )}
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Credits Added</span>
            <Badge className="bg-emerald-900/40 text-emerald-300 border border-emerald-700/40">
              +{credits} Credit{Number(credits) > 1 ? "s" : ""}
            </Badge>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Updated Balance</span>
            <span className="text-emerald-400 font-bold text-lg flex items-center gap-1">
              <CreditCard className="h-4 w-4" />
              {balance} Credits
            </span>
          </div>
          {txId && (
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Transaction ID</span>
              <span className="text-xs text-gray-400 font-mono truncate max-w-[180px]">{txId}</span>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="p-3 rounded-lg bg-yellow-900/10 border border-yellow-700/20 mb-8">
        <p className="text-yellow-300 text-xs">
          This was a demo transaction. No real money was charged.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button asChild className="bg-emerald-600 hover:bg-emerald-700 text-white">
          <Link href="/doctors">
            Find Doctors <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
        <Button asChild variant="outline" className="border-emerald-700/30">
          <Link href="/appointments">My Appointments</Link>
        </Button>
      </div>
    </div>
  );
}
