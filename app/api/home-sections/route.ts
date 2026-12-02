import { NextRequest } from "next/server";
import connectDB from "@/app/lib/db";
import HomeSection from "@/app/models/HomeSection-model";
import { successResponse, errorResponse } from "@/app/middleware/response";
import { requireAdmin } from "@/app/middleware/auth";
import { handleOptions } from "@/app/lib/cors";

// GET - public
export async function GET() {
  try {
    await connectDB();
    let doc = await HomeSection.findOne();
    if (!doc) doc = await HomeSection.create({});
    return successResponse({ homeSections: doc });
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
    let doc = await HomeSection.findOne();
    if (!doc) doc = await HomeSection.create({});

    if (body.newArrivals) {
      const na = body.newArrivals;
      if (na.isActive !== undefined) doc.newArrivals.isActive = !!na.isActive;
      if (na.title !== undefined)    doc.newArrivals.title    = String(na.title).slice(0, 80);
      if (na.subtitle !== undefined) doc.newArrivals.subtitle = String(na.subtitle).slice(0, 80);
      if (na.count !== undefined)    doc.newArrivals.count    = Math.min(Math.max(Number(na.count) || 8, 1), 24);
    }
    if (body.shopLook) {
      const sl = body.shopLook;
      if (sl.isActive !== undefined) doc.shopLook.isActive = !!sl.isActive;
      if (sl.title !== undefined)    doc.shopLook.title    = String(sl.title).slice(0, 80);
    }

    doc.markModified("newArrivals");
    doc.markModified("shopLook");
    await doc.save();
    return successResponse({ homeSections: doc });
  } catch (err: any) {
    return errorResponse(err.message, 500);
  }
}

export async function OPTIONS(req: NextRequest) {
  return handleOptions(req.headers.get("origin"));
}
