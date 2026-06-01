"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { getBarberToken } from "@/lib/auth";
import { Service } from "@/lib/types";
import AddServiceForm from "@/app/components/AddService/AddServiceForm";

export default function VisitPage() {
  const router = useRouter();
  const [services, setServices] = useState<Service[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingServices, setLoadingServices] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!getBarberToken()) {
      router.push("/barber-login");
      return;
    }

    const loadServices = async () => {
      try {
        setLoadingServices(true);
        const data = await api.getServices();
        setServices(data);
      } catch (err) {
        console.log(err);
        setError("An error occurred while loading the list of services.");
      } finally {
        setLoadingServices(false);
      }
    };

    loadServices();
  }, [router]);

  const handleAddVisit = async () => {
    if (!selected) return setError("Service auswählen");

    
    const clientId =
      localStorage.getItem("currentClientId") ||
      localStorage.getItem("currentClientQr");

    if (!clientId) return router.push("/login");

    setLoading(true);
    setError("");

    try {
      await api.addVisit(clientId, selected);

      router.push("/points");
    } catch (err) {
      if (err instanceof Error) setError(err.message);
      else setError("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-6 text-stone-200">
      <div className="flex items-center justify-between border-b border-stone-800 pb-4">
        <button
          onClick={() => router.back()}
          className="text-stone-400 hover:text-[#d4af37] text-sm font-medium"
        >
          ← zurück
        </button>
        <h1 className="text-xl md:text-2xl font-bold text-[#d4af37]">
          Service auswählen ✂️
        </h1>
        <div className="w-12"></div>
      </div>

      {loadingServices ? (
        <p className="text-center text-gray-500 my-10 animate-pulse">
          Services wird abgerufen... ✂️
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full ">
          {services.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelected(s.id)}
              className={`hover:bg-amber-500 flex justify-between items-center p-5 rounded-xl border transition-all duration-200
                ${selected === s.id ? "bg-amber-950/30 border-[#d4af37]" : "bg-black/40 border-stone-800"}`}
            >
              <span className="font-bold text-white">{s.name}</span>
              <span className="text-sm font-mono">+{s.points} Punkte</span>
            </button>
          ))}
        </div>
      )}

      {error && (
        <p className="text-red-500 text-sm text-center bg-red-950/10 p-3 rounded-xl">
          {error}
        </p>
      )}

      <button
        onClick={handleAddVisit}
        disabled={!selected || loading || loadingServices}
        className="bg-[#d4af37] text-black py-4 rounded-xl w-full font-bold text-base disabled:opacity-40 transition-all mt-4"
      >
        {loading ? "Loading..." : "Besuch bestätigen ✅"}
      </button>

      <div className="mt-6 pt-6 border-t border-stone-800">
        <AddServiceForm />
      </div>
    </div>
  );
}
