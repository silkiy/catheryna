"use client";

import React, { useEffect, useState } from "react";
import { BirthdayClosedPage } from "@/components/BirthdayClosedPage";
import { OpeningPage } from "@/components/OpeningPage";
import { EditorialHero } from "@/components/EditorialHero";
import { ArtisanalCandle } from "@/components/ArtisanalCandle";
import { OrigamiStarJar } from "@/components/OrigamiStarJar";
import { EditorialLetter } from "@/components/EditorialLetter";
import { EditorialLookbook } from "@/components/EditorialLookbook";
import { EmbossedVouchers } from "@/components/EmbossedVouchers";
import { MinimalistReplyForm } from "@/components/MinimalistReplyForm";
import { AudioController } from "@/components/AudioController";
import { BIRTHDAY_CONFIG } from "@/lib/birthday-data";
import { getBirthdayAccessState } from "@/lib/birthday-access";
import { PLAYLIST, soundEngine } from "@/lib/birthday-sound";

export default function Home() {
  const [isOpened, setIsOpened] = useState(false);
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const accessState = currentTime
    ? getBirthdayAccessState(currentTime, BIRTHDAY_CONFIG.targetDate)
    : "checking";

  useEffect(() => {
    const updateTime = () => setCurrentTime(new Date());
    updateTime();
    const interval = window.setInterval(updateTime, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (accessState !== "open") {
      soundEngine.stop();
    }
  }, [accessState]);

  const handleOpenInvitation = () => {
    if (getBirthdayAccessState(new Date(), BIRTHDAY_CONFIG.targetDate) !== "open") return;

    const trackIndex = PLAYLIST.findIndex((track) => track.id === "cinderella-mac-miller");
    soundEngine.playTrack(trackIndex === -1 ? 0 : trackIndex);
    setIsOpened(true);
    window.scrollTo({ top: 0 });
  };

  if (accessState !== "open") {
    return <BirthdayClosedPage state={accessState} currentTime={currentTime} />;
  }

  if (!isOpened) {
    return <OpeningPage onOpen={handleOpenInvitation} />;
  }

  return (
    <main className="relative min-h-screen linen-bg text-rose-ink overflow-x-hidden selection:bg-[#A45C68] selection:text-white pb-20">
      
      <EditorialHero />

      <ArtisanalCandle />

      <OrigamiStarJar />

      <EditorialLetter />

      <EditorialLookbook />

      <MinimalistReplyForm />

      <AudioController />

      {/* Editorial Footer */}
      <footer className="w-full max-w-5xl mx-auto px-4 py-8 mt-12 border-t border-[#E8E2D8] text-center text-xs text-[#8C8479] font-sans">
        <p>© Crafted for Catheryna • Birthday Edition</p>
      </footer>
    </main>
  );
}
