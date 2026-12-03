"use client";

import React from "react";
import Link from "next/link";
import { Check, Zap } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { PACKAGES } from "@/lib/packages";

export default function Pricing() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {Object.values(PACKAGES).map((plan) => (
        <Card
          key={plan.id}
          className={`relative border transition-all duration-300 hover:scale-[1.02] ${
            plan.recommended
              ? "border-emerald-500/60 bg-gradient-to-b from-emerald-950/60 to-emerald-950/20 shadow-lg shadow-emerald-900/30"
              : "border-emerald-900/30 bg-gradient-to-b from-emerald-950/30 to-transparent hover:border-emerald-700/50"
          }`}
        >
          {plan.recommended && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <Badge className="bg-emerald-500 text-white px-3 py-1 text-xs font-semibold flex items-center gap-1">
                <Zap className="h-3 w-3" />
                Recommended
              </Badge>
            </div>
          )}
          <CardContent className="p-6 flex flex-col h-full">
            <div>
              <h2 className="text-2xl font-bold text-white">{plan.name}</h2>
              <p className="text-muted-foreground mt-1 text-sm">{plan.description}</p>
              <p className="text-4xl font-bold text-emerald-400 my-5">
                ₹{plan.price}
              </p>
              <p className="text-sm text-emerald-300 mb-4 font-medium">
                {plan.credits} Consultation Credit{plan.credits > 1 ? "s" : ""}
              </p>
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-gray-300">
                    <Check className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-auto">
              <Button
                asChild
                className={`w-full ${
                  plan.recommended
                    ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                    : "bg-emerald-900/40 hover:bg-emerald-800/60 text-emerald-300 border border-emerald-700/40"
                }`}
              >
                <Link href={`/checkout?package=${plan.id}`}>Buy Now</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
