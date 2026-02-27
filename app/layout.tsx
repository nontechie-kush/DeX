import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "C2D VOC Dashboard | CARS24",
  description: "Dealer & Seller Voice of Customer Analytics — C2D vs C2B Performance",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
