"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { getClient, getToken, saveClient } from "@/lib/auth";
import { Client } from "@/lib/types";
import Image from "next/image";

export default function PointsPage() {
  const router = useRouter();
  const [client, setClient] = useState<Client | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    const cached = getClient();

    if (!token || !cached) {
      router.push("/login");
      return;
    }

    const fetchFreshData = async () => {
      try {
        const fresh = await api.getClientPublic(cached.qrCode);
        // ✅ حفظ النقاط الجديدة في cache
        const updated = { ...cached, points: fresh.points };
        saveClient(updated);
        setClient(updated);
      } catch {
        setClient(cached);
      } finally {
        setLoading(false);
      }
    };

    fetchFreshData();
  }, [router]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!client) return null;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 p-6">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/ost.webp"
          alt="object-cover ✂️"
          fill
          className="object-cover w-full opacity-92"
          priority
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="bg-gray-100 rounded-2xl p-8 flex flex-col items-center gap-2 w-full max-w-sm">
        <h1 className="text-3xl font-bold">
          Hallo {client.name ?? "Lieber Kunde"} 👋
        </h1>
        <p className="text-gray-500 text-sm">Punktestand</p>
        <p className="text-6xl font-bold text-black">{client.points}</p>
        <p className="text-gray-400 text-sm">Punkte</p>
      </div>
    </div>
  );
}
