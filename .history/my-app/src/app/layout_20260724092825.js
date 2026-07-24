import { Inter, Roboto_Mono } from "next/font/google";
import Header from "@/components/Header";
import "./globals.css";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});

const roboto = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "WEG Warehouse",
  description: "WEG Warehouse | Painel de Ocupação",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${roboto.variable} h-full antialiased`}
    >
      <body className="min-h-screen bg-zinc-100 text-zinc-900">
        <Header />
        <main className="mx-auto max-w-360 px-6 py-8 lg:px-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
