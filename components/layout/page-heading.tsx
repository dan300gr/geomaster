import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export function PageHeading({ eyebrow, title, description, backHref = "/" }: { eyebrow: string; title: string; description: string; backHref?: string }) {
  return (
    <div className="page-heading">
      <Link href={backHref} className="back-link"><ArrowLeft size={18} /> Volver</Link>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-heading__description">{description}</p>
    </div>
  );
}
