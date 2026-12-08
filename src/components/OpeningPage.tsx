"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { BIRTHDAY_CONFIG } from "@/lib/birthday-data";

interface OpeningPageProps {
  onOpen: () => void;
}

export function OpeningPage({ onOpen }: OpeningPageProps) {
  return (
    <main className="relative min-h-screen w-full overflow-hidden linen-bg px-4 py-10 text-rose-ink selection:bg-[#A45C68] selection:text-white sm:px-6">
      <div className="absolute inset-0 bg-white/10" aria-hidden="true" />

      <motion.section
        id="opening-page"
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-3xl items-center justify-center"
      >
        <div className="w-full rounded-[2rem] border border-rose-line bg-white/80 px-6 py-12 text-center shadow-xl shadow-rose-wine/15 backdrop-blur-sm sm:px-12 sm:py-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="font-sans text-xs font-medium tracking-wide text-rose-wine"
          >
            A Birthday Tribute
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-5 font-cormorant text-4xl font-normal leading-tight tracking-tight text-rose-ink sm:text-6xl md:text-7xl"
          >
            Selamat Ulang Tahun
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mx-auto mt-6 max-w-2xl font-cormorant italic text-2xl leading-relaxed text-[#A45C68] sm:text-3xl"
          >
            {BIRTHDAY_CONFIG.recipientFullName}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36 }}
            className="mt-4 font-sans text-xs font-medium tracking-widest text-rose-muted sm:text-sm"
          >
            {BIRTHDAY_CONFIG.displayDate || "Tanggal menyusul"}
          </motion.p>

          <motion.button
            type="button"
            onClick={onOpen}
            aria-label="Buka undangan ulang tahun Catheryna"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.48 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="mt-9 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-rose-ink px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-rose-ink/90 active:scale-95"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Buka Undangan</span>
          </motion.button>

          <p className="mt-5 font-sans text-xs leading-relaxed text-rose-muted">
            Klik untuk masuk ke halaman ulang tahun. Musik diputar setelah kamu memilih.
          </p>
        </div>
      </motion.section>
    </main>
  );
}
