"use client";

import { api, clearAllAuth } from "@/lib/api";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

export default function BarberLogoutPage() {
  const router = useRouter();
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    const performBarberLogout = async () => {
      try {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("barberToken");
        localStorage.removeItem("client");

        try {
          clearAllAuth();
        } catch (e) {
          console.log("clearAllAuth helper error or not exported:", e);
        }

        await Promise.race([
          api.barberLogout(),
          new Promise((resolve) => setTimeout(resolve, 300)),
        ]).catch(() => {});

        router.replace("/barber-login");

        router.refresh();
      } catch (error) {
        console.error("Barber Logout error:", error);
        router.replace("/barber-login");
      }
    };

    performBarberLogout();
  }, [router]);

  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen bg-[#0a0a0f] p-4 text-stone-200"
      style={{ fontFamily: "Cairo, sans-serif" }}
    >
      <div className="text-center space-y-4">
        <div className="w-12 h-12 border-4 border-[#c9a84c] border-t-transparent rounded-full animate-spin mx-auto"></div>
        <h1 className="text-lg font-bold text-white tracking-wide">
          Wird abgemeldet...
        </h1>
        <p className="text-xs text-stone-500">
          Bitte warten, Barber wird abgemeldet.
        </p>
      </div>
    </div>
  );
}
