"use client";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { saveBarberToken } from "@/lib/auth";

export default function BarberLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) return setError("Geben Sie alle Daten ein.");
    setLoading(true);
    setError("");

    try {
      const data = await api.barberLogin(username, password);
      saveBarberToken(data.accessToken);
      router.push("/");
    } catch (err) {
      if (err instanceof Error) setError(err.message);
      else setError("Ein Fehler aufgetreten.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12 text-stone-200">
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

      <div id="hidden-reader" className="hidden" />

      <div className="w-full max-w-md rounded-2xl border p-6 shadow-xl backdrop-blur-lg sm:p-8">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl p-4">
            Anmelden ✂️
          </h1>
          <input
            type="text"
            placeholder="User Name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full text-center border mb-7 border-stone-800 bg-black/60 rounded-xl p-3 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-[#d4af37] transition-colors"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            className="w-full text-center border mb-7 border-stone-800 bg-black/60 rounded-xl p-3 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-[#d4af37] transition-colors"
          />

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        </div>

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full rounded-xl bg-[#d4af37] px-4 py-3.5 text-sm font-bold text-black transition-all duration-200 hover:bg-[#ebd06a] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none shadow-lg shadow-[#d4af37]/10 cursor-pointer"
        >
          {loading ? "Anmeldung loading" : "Anmelden"}
        </button>
      </div>
    </div>
  );
}
