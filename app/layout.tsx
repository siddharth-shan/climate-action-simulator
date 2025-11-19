import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Climate Action Simulator - Save the Planet!",
  description: "An educational game for kids to learn about climate change and environmental solutions through fun, interactive gameplay.",
  keywords: ["climate change", "education", "kids", "game", "environment", "sustainability"],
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
