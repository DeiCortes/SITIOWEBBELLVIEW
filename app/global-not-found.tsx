import type { Metadata } from "next";
import Link from "next/link";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  title: "Page not found · BellView",
};

/** 404 for any URL outside /en and /es (bypasses the [lang] layout). */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="grid min-h-svh place-items-center bg-ivory px-6 text-center">
        <main>
          <p className="eyebrow justify-center">404</p>
          <h1 className="display mt-5 text-5xl sm:text-6xl">
            This page has <em className="text-terracotta">wandered off.</em>
          </h1>
          <p className="lead mx-auto mt-5 max-w-md">Esta página no existe. Let us take you back to BellView.</p>
          <div className="mt-10 flex justify-center gap-3">
            <Link href="/en" className="btn btn-dark">
              English
            </Link>
            <Link href="/es" className="btn btn-outline">
              Español
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
