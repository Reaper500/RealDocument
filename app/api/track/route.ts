import { NextRequest, NextResponse } from "next/server";
import { getClientIP, getUserAgent, getReferrer } from "@/lib/utils";

export async function GET(request: NextRequest) {
  try {
    const ip = getClientIP(request);
    const userAgent = getUserAgent(request);
    const referrer = getReferrer(request);
    const url = new URL(request.url);
    const utmSource = url.searchParams.get("utm_source");
    const utmMedium = url.searchParams.get("utm_medium");
    const utmCampaign = url.searchParams.get("utm_campaign");

    const trackingData = {
      timestamp: new Date().toISOString(),
      ip,
      userAgent,
      referrer,
      utm: {
        source: utmSource || null,
        medium: utmMedium || null,
        campaign: utmCampaign || null,
      },
      path: url.searchParams.get("path") || "unknown",
    };

    // In production, forward to your secure webhook
    // Example: await fetch('YOUR_WEBHOOK_URL', { method: 'POST', body: JSON.stringify(trackingData) })
    
    // For now, we'll just log to console (remove in production)
    console.log("Tracking pixel:", JSON.stringify(trackingData, null, 2));

    // Return 1x1 transparent pixel
    const pixel = Buffer.from(
      "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
      "base64"
    );

    return new NextResponse(pixel, {
      status: 200,
      headers: {
        "Content-Type": "image/gif",
        "Cache-Control": "no-store, no-cache, must-revalidate",
        "Pragma": "no-cache",
        "Expires": "0",
      },
    });
  } catch (error) {
    console.error("Error tracking:", error);
    // Return transparent pixel even on error
    const pixel = Buffer.from(
      "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
      "base64"
    );
    return new NextResponse(pixel, {
      status: 200,
      headers: { "Content-Type": "image/gif" },
    });
  }
}

