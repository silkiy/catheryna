// Centralized WhatsApp redirect helper for birthday responses

import { BIRTHDAY_CONFIG } from "@/lib/birthday-data";

export const WA_PHONE_NUMBER =
  process.env.NEXT_PUBLIC_WA_PHONE_NUMBER?.trim() ||
  BIRTHDAY_CONFIG.partnerWhatsApp.trim();

export function openWhatsAppChat(customMessage?: string) {
  if (typeof window === "undefined") return;

  const message = customMessage?.trim() || "";
  const phoneNumber = WA_PHONE_NUMBER.replace(/\D/g, "");
  const baseUrl = phoneNumber ? `https://wa.me/${phoneNumber}` : "https://wa.me/";
  const url = message ? `${baseUrl}?text=${encodeURIComponent(message)}` : baseUrl;

  window.open(url, "_blank", "noopener,noreferrer");
}
