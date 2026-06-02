import Link from "next/link";

export default function Home() {
  return (
    <main className=" flex justify-center text-center p-4">
      <div className="z-10">
        <h1 className="text-5xl md:text-7xl font-extrabold text-blue-400 mb-6 drop-shadow-2xl">
          Willkommen bei Ost ,{" "}
          <span className="text-amber-500">Style Friseur</span>
        </h1>

        <div className="flex flex-wrap justify-center gap-6">
          <Link
            className="p-4 bg-amber-500 hover:bg-amber-600 text-black font-bold px-8 py-4 rounded-full transition-all transform hover:scale-105"
            href="/login"
          >
            Anmelden
          </Link>

          <Link
            className="bg-transparent border-2 border-white hover:bg-white hover:text-black text-white font-bold px-8 py-4 rounded-full transition-all"
            href="/bonus"
          >
            Prämien 🎁
          </Link>
        </div>
        <nav className="z-10 w-full text-2xl text-pink-400 not-last-of-type:border-t border-stone-700 pt-4 pb-2 flex flex-wrap justify-center gap-x-6 gap-y-1">
          <span className="font-bold text-[#d4af37] w-full mb-1">
            Öffnungszeiten
          </span>
          <span>Mo – Fr: 09:00 – 19:00</span>
          <span>Samstag: 09:00 – 16:30</span>
          <span>📞 015755766488</span>
          <span>📍 Puschkinplatz 16, Greiz 07973</span>
        </nav>
      </div>
    </main>
  );
}
