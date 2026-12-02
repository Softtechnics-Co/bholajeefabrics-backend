import { NextRequest } from "next/server";
import connectDB from "@/app/lib/db";
import PaymentSettings from "@/app/models/PaymentSettings";
import { successResponse, errorResponse } from "@/app/middleware/response";
import { requireAdmin } from "@/app/middleware/auth";
import { handleOptions } from "@/app/lib/cors";

async function getOrCreate() {
  let doc = await PaymentSettings.findOne();
  if (!doc) doc = await PaymentSettings.create({});
  return doc;
}

// GET - public (checkout isko read karta hai)
export async function GET() {
  try {
    await connectDB();
    const doc = await getOrCreate();
    return successResponse({ paymentSettings: doc });
  } catch (err: any) {
    return errorResponse(err.message, 500);
  }
}

// PUT - admin only
export async function PUT(req: NextRequest) {
  const { error } = requireAdmin(req);
  if (error) return error;
  try {
    await connectDB();
    const body = await req.json();
    const doc: any = await getOrCreate();

    for (const f of ["codEnabled", "bankEnabled", "freeDelivery"]) {
      if (body[f] !== undefined) doc[f] = !!body[f];
    }
    const textMax: Record<string, number> = { bankName: 100, accountTitle: 100, accountNumber: 40, iban: 40, instructions: 500 };
    for (const [f, max] of Object.entries(textMax)) {
      if (body[f] !== undefined) doc[f] = String(body[f]).slice(0, max).trim();
    }
    await doc.save();
    return successResponse({ paymentSettings: doc });
  } catch (err: any) {
    return errorResponse(err.message, 500);
  }
}

export async function OPTIONS(req: NextRequest) {
  return handleOptions(req.headers.get("origin"));
}
