"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { saveToken, saveClient } from "@/lib/auth";
import { Html5Qrcode } from "html5-qrcode";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [qrCode, setQrCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState("");

  const qrScannerRef = useRef<Html5Qrcode | null>(null);

  const startCameraScan = async () => {
    setError("");
    setScanStatus("Die Kamera startet... 📷");
    setIsScanning(true);

    setTimeout(async () => {
      try {
        const scanner = new Html5Qrcode("reader");
        qrScannerRef.current = scanner;

        await scanner.start(
          { facingMode: "environment" },
          {
            fps: 25,
            qrbox: { width: 250, height: 250 },
            videoConstraints: {
              width: { ideal: 1920 },
              height: { ideal: 1080 },
              facingMode: "environment",
            },
          },
          (decodedText) => {
            setQrCode(decodedText);
            stopScanner();
            setScanStatus("✅ Der Code wurde erfolgreich gescannt!");
          },
          () => {},
        );
      } catch (err) {
        console.error("Camera error:", err);
        setIsScanning(false);
        setScanStatus("");

        if (
          err instanceof Error &&
          (err.name === "NotAllowedError" ||
            err.message.includes("Permission denied"))
        ) {
          setError(
            "❌ Kamerazugriff verweigert. Bitte aktivieren Sie ihn oder verwenden Sie die Option „Code-Bild hochladen“.",
          );
        } else {
          setError("❌ Die Live-Kamera kann derzeit nicht gestartet werden.");
        }
      }
    }, 100);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setScanStatus("Bild wird gelesen... ⏳");
    setError("");
    stopScanner();

    try {
      const html5Qrcode = new Html5Qrcode("hidden-reader");
      const decodedText = await html5Qrcode.scanFile(file, true);
      setQrCode(decodedText);
      setScanStatus("✅ Der Code wurde erfolgreich gelesen!");
    } catch (err) {
      console.error(err);
      setScanStatus("");
      setError("❌ Wir konnten in diesem Bild keinen klaren QR-Code finden.");
    }
  };

  const stopScanner = async () => {
    setIsScanning(false);
    setScanStatus("");
    if (qrScannerRef.current && qrScannerRef.current.isScanning) {
      try {
        await qrScannerRef.current.stop();
        qrScannerRef.current = null;
      } catch (err) {
        console.error("Failed to stop scanner", err);
      }
    }
  };

  useEffect(() => {
    return () => {
      if (qrScannerRef.current && qrScannerRef.current.isScanning) {
        qrScannerRef.current.stop().catch((err) => console.error(err));
      }
    };
  }, []);

  const handleLogin = async () => {
    if (!qrCode) return setError("Bitte QR-Code eingeben oder scannen");
    setLoading(true);
    setError("");

    try {
      const data = await api.login(qrCode);
      saveToken(data.accessToken);
      saveClient(data.client);
      localStorage.setItem("currentClientQr", qrCode);
      router.push("/");
    } catch (err) {
      if (err instanceof Error) setError(err.message);
      else setError("Ein Fehler ist aufgetreten");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12 text-stone-200 ">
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
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Anmelden ✂️
          </h1>
          <p className="mt-2 text-xs text-stone-400">
            Nutze deinen persönlichen QR-Code für den Salon-Check-in.
          </p>
          <span className="mb-3 block text-center text-xs font-medium text-stone-400">
            QR-Code Einscannen
          </span>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={isScanning ? stopScanner : startCameraScan}
              className={`w-full text-center py-3 px-4 rounded-xl text-sm font-bold border transition-all cursor-pointer ${
                isScanning
                  ? "border-red-900 bg-red-950/40 text-red-400 hover:bg-red-950/60"
                  : "border-amber-900/60 bg-gray-950 text-amber-500 hover:bg-gray-900"
              }`}
            >
              {isScanning ? "Abbrechen ✖" : "Kamera öffnen 📷"}
            </button>

            <label className="w-full text-center py-3 px-4 rounded-xl text-sm font-bold border border-amber-900/60 bg-gray-950 text-stone-300 hover:bg-gray-900 transition-all cursor-pointer flex items-center justify-center gap-1">
              Bild hochladen 🖼️
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          {isScanning && (
            <div className="mt-4 overflow-hidden rounded-xl border border-stone-800 bg-black">
              <div id="reader" className="w-full mx-auto"></div>
            </div>
          )}

          {scanStatus && (
            <p className="mt-3 text-center text-xs font-medium text-emerald-400 bg-emerald-950/20 py-1.5 px-3 rounded-lg border border-emerald-900/30">
              {scanStatus}
            </p>
          )}
        </div>

        <div>
          <input
            type="text"
            placeholder="Oder QR-Code Inhalt hier einfügen"
            value={qrCode}
            onChange={(e) => setQrCode(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            className="w-full text-center border mb-7 border-stone-800 bg-black/60 rounded-xl p-3 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-[#d4af37] transition-colors"
          />
        </div>

        {error && (
          <div className="rounded-xl border border-red-900/40 bg-red-950/30 p-3 text-center text-xs font-medium text-red-400">
            {error}
          </div>
        )}

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full rounded-xl bg-[#d4af37] px-4 py-3.5 text-sm font-bold text-black transition-all duration-200 hover:bg-[#ebd06a] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none shadow-lg shadow-[#d4af37]/10 cursor-pointer"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg
                className="h-4 w-4 animate-spin text-black"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              Wird verifiziert...
            </span>
          ) : (
            "Eingang"
          )}
        </button>

        <p className="text-center text-xs text-stone-400 mt-4">
          Neukunde?{" "}
          <Link
            href="/register"
            className="font-semibold text-[#d4af37] hover:underline hover:text-[#ebd06a] transition-colors"
          >
            Jetzt registrieren
          </Link>
        </p>
      </div>
    </div>
  );
}
