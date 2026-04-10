import "./globals.css";
import { Cormorant_Garamond, Lavishly_Yours } from "next/font/google";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-serif",
});

const lavishly = Lavishly_Yours({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-lavishly",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${serif.variable} ${lavishly.variable}`}>
      <body className="bg-[#eeedeb] min-h-screen flex justify-center items-start antialiased py-10 font-[var(--font-serif)]">
        <main className="w-full max-w-[500px] shadow-2xl bg-[#eeedeb]">
          {children}
        </main>
      </body>
    </html>
  );
}