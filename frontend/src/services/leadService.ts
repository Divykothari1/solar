import { LeadPayload, LeadResponse } from "@/types/solar";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

/**
 * Submits a solar quote / site survey lead.
 * Currently uses a clean mock response so the frontend works standalone.
 * When your FastAPI / Node backend is ready, set NEXT_PUBLIC_API_BASE_URL in .env.local.
 */
export async function submitLead(payload: LeadPayload): Promise<LeadResponse> {
  if (API_BASE_URL) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/v1/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      return (await response.json()) as LeadResponse;
    } catch (error) {
      console.error("Lead submission failed:", error);
      return {
        success: false,
        message: "Unable to connect to the server. Please try again or call us directly.",
      };
    }
  }

  // Simulated network latency for realistic demo UX
  await new Promise((resolve) => setTimeout(resolve, 900));

  const randomId = Math.floor(1000 + Math.random() * 9000);
  console.log("[Mock API] Lead payload ready for backend:", payload);

  return {
    success: true,
    referenceId: `SOL-2026-${randomId}`,
    message:
      "Your free 3D site survey request is confirmed! Our solar engineer will contact you within 2 business hours.",
  };
}