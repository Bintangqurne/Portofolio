import type { Metadata, Viewport } from "next";
import { Caveat, Figtree, Fragment_Mono, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const fragmentMono = Fragment_Mono({
  variable: "--font-fragment",
  subsets: ["latin"],
  weight: ["400"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

const caveat = Caveat({
  variable: "--font-signature",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Bintang Qurne — Full-Stack Developer & Software Engineer",
  description: "Portfolio of Bintang Qurne, a full-stack developer and software engineer in Jakarta building web apps, machine learning products, and cloud systems.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

import SmoothScroll from "./components/SmoothScroll";
import StyledJsxRegistry from "./registry";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${fragmentMono.variable} ${ibmPlexMono.variable} ${caveat.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0d0d0d] text-[#ffffff] font-sans selection:bg-white selection:text-black">
        <StyledJsxRegistry>
          <SmoothScroll>{children}</SmoothScroll>
        </StyledJsxRegistry>
      </body>
    </html>
  );
}
