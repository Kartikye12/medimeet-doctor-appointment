"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { PACKAGES } from "@/lib/packages";

// PACKAGES is imported from lib/packages.js (shared, non-server file)
// Never trust client-provided price/credits — always use server-side PACKAGES

/**
 * Process a demo purchase — no real payment gateway used.
 * Atomically creates a CreditTransaction and increments user credits.
 */
export async function processDemoPurchase(packageId) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized — please sign in first.");

  // Validate package server-side
  const pkg = PACKAGES[packageId];
  if (!pkg) throw new Error("Invalid package selected.");

  // Fetch the DB user
  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });
  if (!user) throw new Error("User not found in database.");

  // Auto-assign PATIENT role if unassigned
  let dbUser = user;
  if (!user.role || user.role === "UNASSIGNED") {
    dbUser = await db.user.update({
      where: { id: user.id },
      data: { role: "PATIENT" },
    });
  }

  if (dbUser.role === "DOCTOR" || dbUser.role === "ADMIN") {
    throw new Error("Only patients can purchase credit packages.");
  }

  // Atomic transaction: create record + increment credits
  const result = await db.$transaction(async (tx) => {
    const transaction = await tx.creditTransaction.create({
      data: {
        userId: dbUser.id,
        amount: pkg.credits,
        type: "CREDIT_PURCHASE",
        packageId: pkg.id,
      },
    });

    const updatedUser = await tx.user.update({
      where: { id: dbUser.id },
      data: { credits: { increment: pkg.credits } },
    });

    return { transaction, updatedUser };
  });

  revalidatePath("/appointments");
  revalidatePath("/doctors");
  revalidatePath("/pricing");

  return {
    success: true,
    transactionId: result.transaction.id,
    creditsAdded: pkg.credits,
    newBalance: result.updatedUser.credits,
    packageName: pkg.name,
  };
}

/**
 * Get the transaction history for the authenticated patient.
 */
export async function getPatientTransactions() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
    include: {
      transactions: {
        orderBy: { createdAt: "desc" },
        take: 50,
      },
    },
  });

  if (!user) throw new Error("User not found.");

  return { transactions: user.transactions, credits: user.credits };
}
