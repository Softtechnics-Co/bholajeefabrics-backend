import { NextResponse } from "next/server";

// Root "/" par 404 ki jagah health-check response
export async function GET() {
  return NextResponse.json({
    success: true,
    service: "bholajeefabrics-backend",
    status: "ok",
  });
}
