import { getPatientTransactions } from "@/actions/purchase";
import { getCurrentUser } from "@/actions/onboarding";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CreditCard, TrendingUp, TrendingDown, Settings } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

const TYPE_LABELS = {
  CREDIT_PURCHASE: { label: "Credit Purchase", color: "text-emerald-400", icon: TrendingUp },
  APPOINTMENT_DEDUCTION: { label: "Appointment", color: "text-red-400", icon: TrendingDown },
  ADMIN_ADJUSTMENT: { label: "Admin Adjustment", color: "text-yellow-400", icon: Settings },
};

export default async function TransactionsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/sign-in");

  let transactions = [];
  let credits = 0;
  try {
    const data = await getPatientTransactions();
    transactions = data.transactions;
    credits = data.credits;
  } catch {
    // handled below
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <Link
        href="/doctors"
        className="flex items-center text-muted-foreground hover:text-white transition-colors mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Doctors
      </Link>

      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-white">Transaction History</h1>
        <Badge className="bg-emerald-900/40 text-emerald-300 border border-emerald-700/40 px-3 py-1 text-sm flex items-center gap-1">
          <CreditCard className="h-3.5 w-3.5" />
          {credits} Credits
        </Badge>
      </div>

      {transactions.length === 0 ? (
        <Card className="border-emerald-900/20 text-center py-16">
          <CardContent>
            <CreditCard className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-white font-semibold text-lg mb-2">No transactions yet</h3>
            <p className="text-muted-foreground mb-4">Purchase a credit package to get started.</p>
            <Link href="/pricing" className="text-emerald-400 hover:underline text-sm">
              View Pricing Plans →
            </Link>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-emerald-900/20">
          <CardHeader>
            <CardTitle className="text-white text-base">All Transactions</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-emerald-900/20">
              {transactions.map((tx) => {
                const meta = TYPE_LABELS[tx.type] || TYPE_LABELS.ADMIN_ADJUSTMENT;
                const Icon = meta.icon;
                const isPositive = tx.amount > 0;
                return (
                  <div key={tx.id} className="flex items-center justify-between px-6 py-4 hover:bg-emerald-950/20 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-emerald-900/20 flex items-center justify-center flex-shrink-0">
                        <Icon className={`h-4 w-4 ${meta.color}`} />
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium">{meta.label}</p>
                        {tx.packageId && (
                          <p className="text-xs text-muted-foreground capitalize">
                            Package: {tx.packageId}
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground">
                          {format(new Date(tx.createdAt), "dd MMM yyyy, h:mm a")}
                        </p>
                      </div>
                    </div>
                    <span className={`font-bold text-sm ${isPositive ? "text-emerald-400" : "text-red-400"}`}>
                      {isPositive ? "+" : ""}{tx.amount} Credit{Math.abs(tx.amount) !== 1 ? "s" : ""}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
