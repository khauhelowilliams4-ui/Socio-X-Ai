import { Outlet, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Logo from "../components/Logo";
import SupportChat from "../components/SupportChat";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white selection:bg-brand-primary selection:text-black">
      <Navbar />
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
      <SupportChat />
      <footer className="bg-black border-t border-white/10 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col gap-4">
             <div className="flex items-center gap-3">
              <Logo size={24} />
               <span className="text-xl font-display font-bold">
                Sociox<span className="text-brand-primary">AI</span>
              </span>
             </div>
            <p className="text-white/40 text-sm max-w-xs">
              Scaling businesses with autonomous AI content, leads, and sales systems.
            </p>
          </div>
          <div className="flex gap-8 text-sm text-white/60">
            <Link to="/pricing" className="hover:text-white">Pricing</Link>
            <Link to="/services" className="hover:text-white">Services</Link>
            <Link to="/onboarding" className="hover:text-white">Start Now</Link>
          </div>
          <p className="text-white/40 text-xs">
            © 2026 SocioxAI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
