import { NextResponse } from "next/server";

const LOOPS_API_URL = "https://app.loops.so/api/v1/contacts/create";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { full_name, email, city, telephone, age_range } = body;

    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.LOOPS_API_KEY;
    if (!apiKey) {
      console.error("LOOPS_API_KEY is not configured");
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    // Split full_name into firstName and lastName
    const nameParts = (full_name || "").trim().split(/\s+/);
    const firstName = nameParts[0] || "";
    const lastName = nameParts.slice(1).join(" ") || "";

    const payload: Record<string, string | undefined> = {
      email: email.trim(),
      firstName: firstName || undefined,
      lastName: lastName || undefined,
      city: city?.trim() || undefined,
      telephone: telephone?.trim() || undefined,
      age_range: age_range?.trim() || undefined,
    };

    // Remove undefined values
    const cleanPayload = Object.fromEntries(
      Object.entries(payload).filter(([, v]) => v != null && v !== "")
    );

    const response = await fetch(LOOPS_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(cleanPayload),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      // 409 = contact already exists - treat as success for idempotency
      if (response.status === 409) {
        return NextResponse.json({ success: true });
      }
      console.error("Loops API error:", response.status, data);
      return NextResponse.json(
        { error: data?.message || "Failed to add contact" },
        { status: response.status }
      );
    }

    return NextResponse.json({ success: true, id: data.id });
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
