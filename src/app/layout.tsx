import "./globals.css";
import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "NEXORA",
  description: "AI Chat Assistant",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        {/* Toast notifications */}
        <Toaster position="top-right" />

        {children}
      </body>
    </html>
  );
}