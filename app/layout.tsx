import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { headers } from "next/headers";
import "flag-icons/css/flag-icons.min.css";
import "sweetalert2/dist/sweetalert2.min.css";
import "./globals.css";
import { AppHeader } from "@/components/layout/app-header";
import { ThemeProvider } from "@/components/providers/theme-provider";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);
  const description = "Memoriza banderas, capitales, regiones y ciudades de 52 países con partidas rápidas y un mapa interactivo.";

  return {
    metadataBase,
    title: { default: "Geo Master — Aprende jugando", template: "%s · Geo Master" },
    description,
    openGraph: {
      type: "website",
      locale: "es_ES",
      title: "Geo Master — Aprende jugando",
      description,
      images: [{ url: "/og.png", width: 1731, height: 909, alt: "Geo Master: Aprende jugando. Domina los países." }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Geo Master — Aprende jugando",
      description,
      images: ["/og.png"],
    },
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={poppins.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <AppHeader />
          <main className="site-main">{children}</main>
          <footer className="site-footer"><span aria-hidden="true">★</span> Aprende jugando. Explora el mundo. Conviértete en un Geo Master.</footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
