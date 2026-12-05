export type ConversionEventName =
  | "whatsapp_click"
  | "partnership_click"
  | "product_info_open";

export interface ConversionEventPayload {
  location: string;
  label?: string;
}

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      params?: Record<string, string | undefined>
    ) => void;
    dataLayer?: Array<Record<string, unknown>>;
    va?: (
      command: "event",
      options: { name: string; data?: Record<string, string | undefined> }
    ) => void;
  }
}

/**
 * Emits a privacy-safe conversion event (location & CTA label only, never PII or chat content)
 * to available analytics providers (GA4 gtag, GTM dataLayer, Vercel Analytics) and a DOM CustomEvent.
 */
export function trackConversionEvent(
  eventName: ConversionEventName,
  payload: ConversionEventPayload
): void {
  if (typeof window === "undefined") return;

  const cleanParams: Record<string, string | undefined> = {
    location: payload.location,
    ...(payload.label ? { label: payload.label } : {}),
  };

  try {
    window.gtag?.("event", eventName, cleanParams);
    window.dataLayer?.push({
      event: eventName,
      ...cleanParams,
    });
    window.va?.("event", {
      name: eventName,
      data: cleanParams,
    });
    window.dispatchEvent(
      new CustomEvent("naturaseven:conversion", {
        detail: { event: eventName, ...cleanParams },
      })
    );
  } catch {
    // Analytics must never interrupt user navigation.
  }
}
