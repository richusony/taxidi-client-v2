import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import UserNavbar from "../../../components/layouts/UserNavbar";
import UserFooter from "../../../components/layouts/UserFooter";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Taxidi",
  description: "A car rental platform that simplifies vehicle bookings and host management with a focus on seamless user experience and scalability.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <UserNavbar />
        {children}
        <UserFooter />
      </body>
    </html>
  );
}
