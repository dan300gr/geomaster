import { BookOpen, Home, Settings } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function AppHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Logo />
        <nav className="main-nav" aria-label="Navegación principal">
          <Link href="/" className="nav-link"><Home size={18} /><span>Inicio</span></Link>
          <Link href="/estudio" className="nav-link"><BookOpen size={18} /><span>Estudio</span></Link>
          <Link href="/configuracion" className="nav-link"><Settings size={18} /><span>Ajustes</span></Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
