import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Stethoscope } from "lucide-react";
import Pricing from "@/components/pricing";
import { creditBenefits } from "@/lib/data";

export default function PricingPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Back link */}
      <div className="flex justify-start mb-2">
        <Link
          href="/"
          className="flex items-center text-muted-foreground hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>
      </div>

      {/* Header */}
      <div className="max-w-full mx-auto mb-12 text-center">
        <Badge
          variant="outline"
          className="bg-emerald-900/30 border-emerald-700/30 px-4 py-1 text-emerald-400 text-sm font-medium mb-4"
        >
          Affordable Healthcare
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold gradient-title mb-4">
          Simple, Transparent Pricing
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Choose the perfect consultation package that fits your healthcare
          needs with no hidden fees or long-term commitments
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-5xl mx-auto">
        <Pricing />
      </div>

      {/* How credits work */}
      <div className="max-w-3xl mx-auto mt-12">
        <Card className="bg-muted/20 border-emerald-900/30">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-white flex items-center">
              <Stethoscope className="h-5 w-5 mr-2 text-emerald-400" />
              How Our Credit System Works
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {creditBenefits.map((benefit, index) => (
                <li key={index} className="flex items-start">
                  <div className="mr-3 mt-1 bg-emerald-900/20 p-1 rounded-full">
                    <svg
                      className="h-4 w-4 text-emerald-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <p
                    className="text-muted-foreground"
                    dangerouslySetInnerHTML={{ __html: benefit }}
                  />
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto mt-16 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">
          Questions? We&#39;re Here to Help
        </h2>
        <p className="text-muted-foreground mb-4">
          Contact our support team at support@medimeet.com
        </p>
      </div>
    </div>
  );
}
