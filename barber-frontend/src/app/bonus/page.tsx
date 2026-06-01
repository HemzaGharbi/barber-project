"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { api } from "@/lib/api";
import { getBarberToken, getToken, getClient } from "@/lib/auth";

type BonusItem = {
  id: string;
  title: string;
  imageUrl?: string;
  pointsRequired: number;
};

const BONUS_ITEMS: BonusItem[] = [
  {
    id: "1",
    title: "Gratis Volume Powder",
    pointsRequired: 30,
    imageUrl: "/images/powder-02.jpg",
  },
  {
    id: "2",
    title: "Gratis Gum Gel",
    pointsRequired: 50,
    imageUrl: "/images/gum.jpg",
  },
  {
    id: "3",
    title: "Gratis Wet Wax Styling",
    pointsRequired: 70,
    imageUrl: "/images/wet.jpg",
  },
  {
    id: "4",
    title: "Gratis Barber Cologne",
    pointsRequired: 80,
    imageUrl: "/images/cologne.jpg",
  },
  {
    id: "5",
    title: "Gratis Gold Styling Spray",
    pointsRequired: 70,
    imageUrl: "/images/styling.webp",
  },
  {
    id: "6",
    title: "Gratis VIP Haarschnitt",
    pointsRequired: 100,
    imageUrl: "/images/haare.png",
  },
];
export default function BonusPage() {
  const router = useRouter();

  const [isBarber, setIsBarber] = useState(false);
  const [redeemingId, setRedeemingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const clientQrRef = useRef<string | null>(null);

  useEffect(() => {
    const init = async () => {
      if (!getBarberToken() && !getToken()) {
        router.push("/login");
        return;
      }
      setIsBarber(!!getBarberToken());
      clientQrRef.current =
        getClient()?.qrCode || localStorage.getItem("currentClientQr");
    };
    init();
  }, [router]);

  const handleRedeem = async (item: BonusItem) => {
    if (!clientQrRef.current)
      return setError("QR-Code des Kunden nicht gefunden");
    setRedeemingId(item.id);
    setError("");
    setSuccess("");
    try {
      const res = await api.redeemBonus(
        clientQrRef.current,
        item.pointsRequired,
        item.title,
      );
      setSuccess(
        `✅ Bonus "${res.bonusTitle}" wurde für ${res.clientName} eingelöst — verbleibende Punkte: ${res.remainingPoints}`,
      );
      setTimeout(() => router.push("/points"), 1500);
    } catch (err) {
      if (err instanceof Error) setError(err.message);
    } finally {
      setRedeemingId(null);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-6 text-stone-200 pb-10">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-stone-800 pb-4">
        <button
          onClick={() => router.back()}
          className="text-stone-400 hover:text-[#d4af37] text-sm font-medium"
        >
          ← Zurück
        </button>
        <h1 className="text-xl md:text-2xl font-bold text-[#d4af37]">
          Prämien 🎁
        </h1>
        <div className="w-20" />
      </div>

      {/* رسائل */}
      {error && (
        <div className="rounded-xl border border-red-900/40 bg-red-950/30 p-3 text-center text-xs font-medium text-red-400">
          {error}
        </div>
      )}
      {success && (
        <div className="rounded-xl border border-emerald-900/30 bg-emerald-950/20 p-3 text-center text-xs font-medium text-emerald-400">
          {success}
        </div>
      )}

      {/* البونوسات */}
      {BONUS_ITEMS.length === 0 ? (
        <p className="text-center text-stone-500 mt-10">
          Noch keine Prämien verfügbar.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {BONUS_ITEMS.map((item) => (
            <div
              key={item.id}
              className="bg-black/40 border border-stone-800 rounded-2xl overflow-hidden flex flex-col"
            >
              {item.imageUrl ? (
                <div className="relative w-full h-44">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="w-full h-44 bg-stone-900 flex items-center justify-center text-4xl">
                  🎁
                </div>
              )}

              <div className="p-4 flex flex-col gap-2 flex-1">
                <h2 className="font-bold text-white text-base">{item.title}</h2>

                <div className="mt-auto pt-3 flex items-center justify-between">
                  <span className="text-[#d4af37] font-bold text-sm">
                    {item.pointsRequired} Punkte
                  </span>

                  {isBarber && (
                    <button
                      onClick={() => handleRedeem(item)}
                      disabled={redeemingId === item.id}
                      className="bg-[#d4af37] text-black text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-[#ebd06a] disabled:opacity-50 transition-all"
                    >
                      {redeemingId === item.id ? "..." : "Einlösen 🎁"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
