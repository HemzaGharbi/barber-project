"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { Html5Qrcode } from "html5-qrcode";
import Link from "next/link";
import Image from "next/image";

export default function RegisterPage() {
  const router = useRouter();
  const [qrCode, setQrCode] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState("");

  const qrScannerRef = useRef<Html5Qrcode | null>(null);

  const startCameraScan = async () => {
    setError("");
    setScanStatus("Kamera wird gestartet... 📷");
    setIsScanning(true);

    setTimeout(async () => {
      try {
        const scanner = new Html5Qrcode("reader");
        qrScannerRef.current = scanner;

        await scanner.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: { width: 250, height: 250 } },
          (decodedText) => {
            setQrCode(decodedText);
            stopScanner();
            setScanStatus("✅ QR-Code erfolgreich gescannt");
          },
          () => {
            // Kontinuierlicher Scan-Callback ohne Fehlerbehandlung
          },
        );
      } catch (err) {
        console.error("Camera error:", err);
        setIsScanning(false);
        setScanStatus("");

        if (
          (err instanceof Error && err?.name === "NotAllowedError") ||
          String(err).includes("Permission denied")
        ) {
          setError(
            "❌ Kamerazugriff verweigert. Bitte in den Browsereinstellungen aktivieren oder die Option 'Bild hochladen' nutzen.",
          );
        } else {
          setError(
            "❌ Kamera konnte nicht gestartet werden (Stellen Sie sicher, dass eine sichere HTTPS-Verbindung genutzt wird).",
          );
        }
      }
    }, 100);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setScanStatus("Bild wird verarbeitet... ⏳");
    setError("");
    stopScanner(); // Live-Kamera schließen, falls aktiv

    try {
      const html5Qrcode = new Html5Qrcode("hidden-reader");
      const decodedText = await html5Qrcode.scanFile(file, true);
      setQrCode(decodedText);
      setScanStatus("✅ Code erfolgreich aus dem Bild extrahiert!");
    } catch (err) {
      console.error(err);
      setScanStatus("");
      setError("❌ Kein gut erkennbarer QR-Code auf diesem Bild gefunden.");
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

  const handleRegister = async () => {
    if (!qrCode) return setError("Bitte QR-Code eingeben oder scannen");
    setLoading(true);
    setError("");

    try {
      await api.register(qrCode, name || undefined);
      router.push("/login");
    } catch (err) {
      if (err instanceof Error) setError(err.message);
      else setError("Ein unerwarteter Fehler ist aufgetreten");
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

      <div className="w-full max-w-md rounded-2xl border  p-6 shadow-xl backdrop-blur-md sm:p-8">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Kunden registrieren <span className="text-[#d4af37]">✂️</span>
          </h1>
          <p className="mt-2 text-xs text-stone-400">
            Scanne einen QR-Code oder lade ein Dokument hoch, um fortzufahren.
          </p>
        </div>

        

        <div className="space-y-5">
          {/* Input Name */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-stone-400">
              Name (optional)
            </label>
            <input
              type="text"
              placeholder="z.B. Max Mustermann"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-stone-800 bg-[#181818] px-4 py-3 text-sm text-stone-200 placeholder-stone-600 transition duration-200 focus:border-[#d4af37] focus:outline-none focus:ring-1 focus:ring-[#d4af37]"
            />
          </div>

          {/* Scanner Interaction Block */}
          <div className="rounded-xl border border-stone-800/60 bg-[#161616] p-4">
            <span className="mb-3 block text-center text-xs font-medium text-stone-400">
              QR-Code Erfassung
            </span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={isScanning ? stopScanner : startCameraScan}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all duration-200 ${
                  isScanning
                    ? "border-red-900/50 bg-red-950/30 text-red-400 hover:bg-red-950/50"
                    : "border-stone-700 bg-stone-800 text-stone-200 hover:bg-stone-700 hover:text-white"
                }`}
              >
                {isScanning ? "Kamera beenden ✖" : "Live-Kamera 📷"}
              </button>

              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-700 bg-stone-800 px-3 py-2.5 text-xs font-semibold text-stone-200 transition-all duration-200 hover:bg-stone-700 hover:text-white">
                Bild hochladen 🖼️
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>

            {/* Camera Viewfinder */}
            {isScanning && (
              <div className="mt-4 overflow-hidden rounded-xl border border-stone-800 bg-black">
                <div id="reader" className="w-full mx-auto"></div>
              </div>
            )}

            {/* Status Message */}
            {scanStatus && (
              <p className="mt-3 text-center text-xs font-medium text-emerald-400 bg-emerald-950/20 py-1.5 px-3 rounded-lg border border-emerald-900/30">
                {scanStatus}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-stone-400">
              QR-Code Daten *
            </label>
            <input
              type="text"
              placeholder="Gescannter Code-Inhalt"
              value={qrCode}
              onChange={(e) => setQrCode(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleRegister()}
              className="w-full rounded-xl border border-stone-800 bg-[#181818] px-4 py-3 font-mono text-sm text-[#d4af37] placeholder-stone-600 transition duration-200 focus:border-[#d4af37] focus:outline-none focus:ring-1 focus:ring-[#d4af37]"
            />
          </div>

          {/* Error Message Box */}
          {error && (
            <div className="rounded-xl border border-red-900/40 bg-red-950/20 p-3 text-center text-xs font-medium text-red-400">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            onClick={handleRegister}
            disabled={loading}
            className="w-full rounded-xl bg-[#d4af37] px-4 py-3.5 text-sm font-bold text-black transition duration-200 hover:bg-[#ebd06a] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none shadow-lg shadow-[#d4af37]/10"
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
                Registrierung läuft...
              </span>
            ) : (
              "Registrieren"
            )}
          </button>

          {/* Redirect Link */}
          <p className="text-center text-xs text-stone-400 mt-2">
            Bereits registriert?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#d4af37] hover:underline hover:text-[#ebd06a] transition-colors"
            >
              Jetzt einloggen
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
