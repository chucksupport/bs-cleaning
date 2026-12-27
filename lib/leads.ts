import { siteConfig, textConsent } from "@/lib/site";
import type { QuoteRequest } from "@/lib/email";

export const serviceNames = {
  "trash-bin": "Trash bin cleaning",
  "pressure-washing": "Pressure washing",
  both: "Trash bin cleaning and pressure washing",
} as const;

export type ServiceType = keyof typeof serviceNames;

/**
 * Puts a quote request on the follow-up list in Lead Collie, next to the email.
 * Says whether it is there. Does nothing until both variables are set.
 */
export async function addToList(data: QuoteRequest): Promise<boolean> {
  const url = process.env.LEAD_COLLIE_URL;
  const key = process.env.LEAD_COLLIE_KEY;
  if (!url || !key) return false;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Form-Key": key },
      body: JSON.stringify({
        name: data.name,
        phone: data.phone,
        email: data.email,
        details: [
          serviceNames[data.serviceType as ServiceType],
          data.address,
          data.notes,
        ]
          .filter(Boolean)
          .join("\n"),
        textConsent: data.textOk ? textConsent : undefined,
        source: data.adSource,
        ad: data.ad,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error(
        `[leads] ${siteConfig.name}: the list answered ${res.status}`,
        await res.text()
      );
    }
    return res.ok;
  } catch (err) {
    console.error("[leads] The list could not be reached:", err);
    return false;
  }
}
