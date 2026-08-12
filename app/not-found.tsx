import { MapPinOff } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="empty-state">
      <span className="empty-state__icon"><MapPinOff size={28} /></span>
      <h1>Esta ruta no está en el mapa</h1>
      <p>Vuelve al inicio para seguir aprendiendo.</p>
      <Link href="/" className="button button--primary">Ir al inicio</Link>
    </section>
  );
}
