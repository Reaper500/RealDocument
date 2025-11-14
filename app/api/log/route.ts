import { NextRequest, NextResponse } from "next/server";
import { getClientIP, getUserAgent, getReferrer } from "@/lib/utils";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const country = formData.get("country") as string;
    const message = formData.get("message") as string;
    const photo = formData.get("photo") as File | null;

    // Get tracking data
    const ip = getClientIP(request);
    const userAgent = getUserAgent(request);
    const referrer = getReferrer(request);
    const url = new URL(request.url);
    const utmSource = url.searchParams.get("utm_source") || "direct";
    const utmMedium = url.searchParams.get("utm_medium") || "none";
    const utmCampaign = url.searchParams.get("utm_campaign") || "none";

    // Prepare log data
    const logData = {
      timestamp: new Date().toISOString(),
      formData: {
        name,
        email,
        country,
        message,
        photoFileName: photo?.name || null,
        photoSize: photo?.size || null,
      },
      tracking: {
        ip,
        userAgent,
        referrer,
        utm: {
          source: utmSource,
          medium: utmMedium,
          campaign: utmCampaign,
        },
      },
    };

    // In production, forward to your secure webhook
    // Example: await fetch('YOUR_WEBHOOK_URL', { method: 'POST', body: JSON.stringify(logData) })
    
    // For now, we'll just log to console (remove in production)
    console.log("Form submission:", JSON.stringify(logData, null, 2));

    // DO NOT store PII long-term - this is for ethical OSINT only
    // Forward to your secure endpoint immediately and delete local logs

    return NextResponse.json(
      { success: true, message: "Application received" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error logging form data:", error);
    return NextResponse.json(
      { success: false, message: "Error processing application" },
      { status: 500 }
    );
  }
}

