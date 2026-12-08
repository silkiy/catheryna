"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/lib/birthday-data";
import type { BirthdayAccessState } from "@/lib/birthday-access";

interface BirthdayClosedPageProps {
  state: BirthdayAccessState | "checking";
}

export function BirthdayClosedPage({ state }: BirthdayClosedPageProps) {
  const displayDate = BIRTHDAY_CONFIG.displayDate || "Tanggal menyusul";
  const recipientName = BIRTHDAY_CONFIG.recipientName || "Catheryna";

  const headline =
    state === "checking"
      ? "Mengecek tanggal hari H..."
      : state === "before"
        ? "Belum hari H."
        : state === "after"
          ? "Hari H sudah lewat."
          : state === "unavailable"
            ? "Tanggal hari H belum diisi."
            : "Website dikunci.";

  const message =
    state === "checking"
      ? "Tunggu sebentar."
      : state === "unavailable"
        ? "Isi `BIRTHDAY_CONFIG.targetDate` + `displayDate` untuk membuka halaman pada hari H."
        : `Website ini hanya bisa dibuka pada ${displayDate}, sepanjang hari H untuk ${recipientName}.`;

  return (
    <main className="relative min-h-screen w-full overflow-hidden linen-bg px-4 py-10 text-rose-ink sm:px-6">
      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-3xl items-center justify-center">
        <div className="w-full rounded-[2rem] border border-rose-line bg-white/80 px-6 py-12 text-center shadow-xl shadow-rose-wine/15 backdrop-blur-sm sm:px-12 sm:py-16">
          <p className="font-sans text-xs font-medium tracking-wide text-rose-wine">
            Catheryna Birthday
          </p>
          <h1 className="mt-5 font-cormorant text-4xl font-normal leading-tight tracking-tight text-rose-ink sm:text-5xl md:text-6xl">
            {headline}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl font-cormorant italic text-xl leading-relaxed text-[#A45C68] sm:text-2xl">
            {recipientName}
          </p>
          <p className="mt-4 font-sans text-sm leading-relaxed text-rose-muted">
            {message}
          </p>
          <p className="mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-rose-line px-4 py-2 font-sans text-xs font-medium text-rose-muted">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Hari H: {displayDate}</span>
          </p>
        </div>
      </section>
    </main>
  );
}
