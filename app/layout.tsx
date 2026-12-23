import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GameStore",
  description: "A Digital store where you can purchase physical games.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
