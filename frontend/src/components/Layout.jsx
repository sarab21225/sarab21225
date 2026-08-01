import { Outlet } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { WhatsappLogo } from "@phosphor-icons/react";
import { site } from "@/data/content";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FCFCFD]">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />

      <a
        href={site.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="floating-whatsapp-btn"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 grid place-items-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 active:scale-95 transition-transform"
      >
        <WhatsappLogo size={28} weight="fill" />
      </a>
    </div>
  );
}
