"use client";

import React from "react";
import { CalendarDays, Sparkles } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/lib/birthday-data";
import {
  getCountdownTimeLeft,
  type BirthdayAccessState,
} from "@/lib/birthday-access";

interface BirthdayClosedPageProps {
  state: BirthdayAccessState | "checking";
  currentTime: Date | null;
}

const zeroCountdown = { days: 0, hours: 0, minutes: 0, seconds: 0 };

function formatUnit(value: number): string {
  return String(value).padStart(2, "0");
}

export function BirthdayClosedPage({ state, currentTime }: BirthdayClosedPageProps) {
  const recipientName = BIRTHDAY_CONFIG.recipientName || "Catheryna";
  const recipientFullName = BIRTHDAY_CONFIG.recipientFullName || recipientName;
  const displayDate = BIRTHDAY_CONFIG.displayDate || "Tanggal menyusul";
  const targetDate = BIRTHDAY_CONFIG.targetDate;
  const hasValidTargetDate =
    targetDate.trim().length > 0 && !Number.isNaN(new Date(targetDate).getTime());

  const timeLeft = currentTime
    ? getCountdownTimeLeft(targetDate, currentTime)
    : { ...zeroCountdown };

  const showCountdown =
    hasValidTargetDate && (state === "checking" || state === "before");

  const headline =
    state === "checking"
      ? "Mengecek tanggal hari H..."
      : state === "before"
        ? "Belum hari H."
        : state === "after"
          ? "Hari H sudah lewat."
          : state === "unavailable"
            ? "Tanggal hari H belum diisi."
            : "Hari H.";

  const message =
    state === "checking"
      ? "Tunggu sebentar; hitungan mundur disiapkan."
      : state === "unavailable"
        ? "Isi BIRTHDAY_CONFIG.targetDate + displayDate untuk membuka halaman pada hari H."
        : state === "after"
          ? `Website hanya bisa dibuka pada ${displayDate}, sepanjang hari H.`
          : state === "before"
            ? `Website hanya bisa dibuka pada ${displayDate}, sepanjang hari H.`
            : `Website dapat dibuka sepanjang hari H untuk ${recipientName}.`;

  const countdownUnits = [
    { key: "days", label: "Hari", value: timeLeft.days },
    { key: "hours", label: "Jam", value: timeLeft.hours },
    { key: "minutes", label: "Menit", value: timeLeft.minutes },
    { key: "seconds", label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <main className="relative min-h-screen w-full overflow-hidden linen-bg px-4 py-10 text-rose-ink sm:px-6">
      <div className="absolute inset-0 bg-white/10" aria-hidden="true" />

      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-4xl items-center justify-center">
        <div className="w-full rounded-[2rem] border border-rose-line bg-white/80 px-6 py-12 shadow-xl shadow-rose-wine/15 backdrop-blur-sm sm:px-12 sm:py-16">
          <div className="text-center">
            <p className="font-sans text-xs font-medium tracking-wide text-rose-wine">
              Catheryna Birthday
            </p>

            <p className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-rose-line px-3 py-1 font-sans text-[11px] font-medium text-rose-muted">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {headline}
            </p>

            <h1 className="mt-5 font-cormorant text-4xl font-normal leading-tight tracking-tight text-rose-ink sm:text-5xl md:text-6xl">
              {recipientFullName}
            </h1>

            <p className="mx-auto mt-4 max-w-xl font-cormorant italic text-xl leading-relaxed text-[#A45C68] sm:text-2xl">
              Selamat Ulang Tahun.
            </p>

            <p className="mx-auto mt-4 max-w-2xl font-sans text-sm leading-relaxed text-rose-muted sm:text-base">
              {message}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-rose-line bg-[#FFF9F6] px-4 py-3">
              <CalendarDays className="h-4 w-4 text-rose-wine" aria-hidden="true" />
              <span className="font-sans text-xs font-medium uppercase tracking-widest text-rose-muted">
                Hari H
              </span>
              <span className="font-sans text-sm font-semibold text-rose-ink">
                {displayDate}
              </span>
            </div>
          </div>

          {showCountdown ? (
            <div className="mt-10" role="timer" aria-label="Hitungan mundur hari H">
              <p className="mb-4 text-center font-sans text-xs font-medium uppercase tracking-widest text-rose-muted">
                Hitungan mundur
              </p>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                {countdownUnits.map((unit) => (
                  <div
                    key={unit.key}
                    className="rounded-2xl border border-rose-line bg-[#FFF9F6] px-4 py-5 text-center"
                  >
                    <span className="block font-cormorant text-3xl font-light leading-none text-rose-ink sm:text-4xl">
                      {formatUnit(unit.value)}
                    </span>
                    <span className="mt-3 block font-sans text-[10px] font-semibold uppercase tracking-widest text-rose-muted">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
