import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LifeStream - Blood Donation Platform",
  description: "Save lives by donating blood. Connect donors with those in need.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50">
        {children}
      </body>
    </html>
  );
}
