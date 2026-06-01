"use client";

import { useState } from "react";
import { api } from "@/lib/api";

interface AddServiceFormProps {
  onServiceAdded?: () => void;
}

export default function AddServiceForm({
  onServiceAdded,
}: AddServiceFormProps) {
  const [serviceName, setServiceName] = useState("");
  const [servicePoints, setServicePoints] = useState<number>(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceName.trim()) return setError("Service eingeben");
    if (servicePoints <= 0)
      return setError("Die Punkte müssen größer als null sein.");

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await api.addServices(serviceName, Number(servicePoints));
      setSuccess(`✅"${serviceName}  wurde Erfolgreich hinzugefügt"`);
      setServiceName("");
      setServicePoints(1);

      if (onServiceAdded) onServiceAdded();
    } catch (err) {
      if (err instanceof Error) setError(err.message);
      else setError("ein fehler aufgetreten");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-6 text-stone-200">
      <h1 className="flex justify-between border-b pb-4 text-amber-500 text-2xl">
        Neuen Service hinzufügen ✂️
      </h1>

      <form onSubmit={handleAddService} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full text-amber-500">
            Service Name
          </label>
          <input
            type="text"
            placeholder="Haare....."
            value={serviceName}
            onChange={(e) => setServiceName(e.target.value)}
            className="flex justify-between items-center p-5 bg-black/40 border-stone-800 rounded-xl border transition-all duration-200 "
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full text-amber-500">
            Punkte
          </label>
          <input
            type="number"
            min="1"
            value={servicePoints}
            onChange={(e) => setServicePoints(Number(e.target.value))}
            className="flex justify-between items-center p-5 bg-black/40 border-stone-800 rounded-xl border transition-all duration-200"
          />
        </div>

        {error && (
          <p className="text-red-500 text-xs bg-red-50 p-2 rounded-lg text-center font-medium">
            {error}
          </p>
        )}
        {success && (
          <p className="text-green-600 text-xs bg-green-50 p-2 rounded-lg text-center font-medium">
            {success}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="bg-amber-400 text-black py-2.5 rounded-xl font-bold text-sm hover:bg-amber-500 transition-colors disabled:opacity-40"
        >
          {loading ? "Speichern loading..." : "Service speichern ✅"}
        </button>
      </form>
    </div>
  );
}
