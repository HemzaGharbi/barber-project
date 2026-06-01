"use client";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";

export default function BarberRegisterPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!username || !password || !confirm)
      return setError("Geben Sie alle Informationen ein.");
    if (password !== confirm)
      return setError("Die Passwörter stimmen nicht überein.");
    if (password.length < 6)
      return setError("Das Passwort muss mindestens 6 Zeichen lang sein.");

    setLoading(true);
    setError("");

    try {
      await api.barberRegister(username, password);
      router.push("/barber-login");
    } catch (err) {
      if (err instanceof Error) setError(err.message);
      else setError("Any");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 p-6">
      <h1 className="text-3xl font-bold">Registrieren💈</h1>
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/barber.webp"
          alt="object-cover ✂️"
          fill
          className="object-cover w-full opacity-92"
          priority
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-sm">
        <input
          type="text"
          placeholder="User Name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border rounded-4xl p-3 w-full  border-blue-700"
        />
        <input
          type="password"
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-3 w-full  border-blue-700 rounded-4xl"
        />
        <input
          type="password"
          placeholder="confirmation password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleRegister()}
          className="border rounded-4xl p-3 w-full  border-blue-700"
        />

        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        <button
          onClick={handleRegister}
          disabled={loading}
          className="bg-blue-500 text-white py-3 rounded-4xl font-bold text-lg disabled:opacity-40  border-blue-700"
        >
          {loading ? "Registration loading..." : "registrieren"}
        </button>

        <p className="text-center text-sm bg-black border-4 border-blue-700 rounded-4xl">
          <a href="/barber-login" className="underline">
            Anmelden
          </a>
        </p>
      </div>
    </div>
  );
}
