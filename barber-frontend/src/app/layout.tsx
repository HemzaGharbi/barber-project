import BackgroundSlideshow from "./components/BackgroundSlideshow";
import Navbar from "./components/NavBar";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className="bg-black"
        style={{ minHeight: "100vh" }}
      >
        <BackgroundSlideshow />
        <div className="flex flex-col md:flex-row min-h-screen w-full">
          <Navbar />
          <main className="flex-1 w-full pt-16 md:pt-0 md:pl-72 transition-all duration-300">
            <div className="p-4 md:p-8">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}