import { NextRequest } from "next/server";
import { requireAuth } from "@/app/middleware/auth";
import cloudinary from "@/app/lib/cloudinary";
import { handleError, successResponse, errorResponse } from "@/app/middleware/response";

// POST /api/upload-signature
// Body: { type: "product" | "slider" }
// Browser isi signature se video seedha Cloudinary par upload karta hai
// (Vercel ki body size limit bypass hoti hai).
const VIDEO_FOLDER: Record<string, string> = {
  product: "ecommerce/product-videos",
  slider:  "ecommerce/slider-videos",
};

export async function POST(req: NextRequest) {
  const { error } = requireAuth(req);
  if (error) return error;

  try {
    const body = await req.json().catch(() => ({}));
    const folder = VIDEO_FOLDER[body.type as string];
    if (!folder) return errorResponse("type must be product or slider", 400);

    const timestamp = Math.round(Date.now() / 1000);
    const signature = cloudinary.utils.api_sign_request(
      { timestamp, folder },
      process.env.CLOUDINARY_API_SECRET as string
    );

    return successResponse({
      cloudName: process.env.CLOUDINARY_CLOUD_NAME,
      apiKey:    process.env.CLOUDINARY_API_KEY,
      timestamp,
      signature,
      folder,
    });
  } catch (err) {
    return handleError(err);
  }
}
