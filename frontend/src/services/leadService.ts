import { LeadPayload, LeadResponse } from "@/types/solar";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

export async function submitLead(payload: LeadPayload): Promise<LeadResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/inquiry`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: payload.name,
        phone: payload.phone,
        city: payload.city,
        monthly_bill: String(payload.monthlyBill),
        property_type: payload.propertyType,
        source:
          payload.source === "calculator_lock"
            ? "Website (Calculator)"
            : "Website",
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const randomId = Math.floor(1000 + Math.random() * 9000);
    return {
      success: true,
      referenceId: `SOL-2026-${randomId}`,
      message:
        "Your free 3D site survey request is confirmed! Our solar engineer will contact you within 2 business hours.",
    };
  } catch (error) {
    console.error("Lead submission failed:", error);
    return {
      success: false,
      message:
        "Unable to connect to the server. Please try again or call us directly.",
    };
  }
}