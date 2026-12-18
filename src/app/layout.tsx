import "~/styles/globals.css";
import { CartProvider } from "~/components/CartProvider";
import { type Metadata } from "next";
import { Geist } from "next/font/google";
import { AuthProvider } from "~/components/authProvider";

export const metadata: Metadata = {
  title: "ByteStore",
  description: "Redescubra os clássicos que marcaram gerações e explore novos universos dos videogames.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${geist.variable}`}>
      <body>
        <AuthProvider>
          <CartProvider>{children}</CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
