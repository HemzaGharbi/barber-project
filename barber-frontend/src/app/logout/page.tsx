"use client";

import { api } from "@/lib/api";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { removeToken } from "@/lib/auth";

export default function LogoutClient() {
  const router = useRouter();
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    const performLogout = async () => {
      try {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("client");

        try {
          removeToken();
        } catch (e) {
          console.log("removeToken helper not found or failed:", e);
        }

        await Promise.race([
          api.logout(),
          new Promise((resolve) => setTimeout(resolve, 600)),
        ]).catch(() => {});

        router.replace("/login");
        router.refresh();
      } catch (error) {
        console.error("Logout error:", error);
        router.replace("/login");
      }
    };

    performLogout();
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0a0a0f] p-4 text-stone-200">
      <div className="text-center space-y-4">
        <div className="w-12 h-12 border-4 border-[#d4af37] border-t-transparent rounded-full animate-spin mx-auto"></div>
        <h1 className="text-lg font-bold text-white tracking-wide">
          Wird abgemeldet...
        </h1>
        <p className="text-xs text-stone-500">
          Ihre Sitzung wird sicher beendet.
        </p>
      </div>
    </div>
  );
}
