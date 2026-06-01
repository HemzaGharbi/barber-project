import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className=" flex justify-center text-center p-4">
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
            Customer Login
          </Link>

          <Link
            className="bg-transparent border-2 border-white hover:bg-white hover:text-black text-white font-bold px-8 py-4 rounded-full transition-all"
            href="/register"
          >
            New Customer
          </Link>
        </div>
      </div>
    </main>
  );
}
