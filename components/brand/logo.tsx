import Image from "next/image";
import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="brand-link" aria-label="Geo Master, ir al inicio">
      <Image src="/brand/logo-mark.svg" width={48} height={48} alt="" className="brand-mark" priority />
      {!compact && <span className="brand-wordmark" aria-hidden="true"><span>GEO</span><span>MASTER</span></span>}
    </Link>
  );
}
