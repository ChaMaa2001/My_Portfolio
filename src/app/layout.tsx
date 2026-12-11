
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chathura Bandara | Full-Stack Developer",
  description:
    "Personal portfolio of Chathura Bandara, an aspiring Full-Stack Developer and UI/UX enthusiast.",
  keywords: [
    "Chathura Bandara",
    "Full-Stack Developer",
    "Web Developer",
    "UI/UX Designer",
    "Developer Portfolio",
  ],
  openGraph: {
    title: "Chathura Bandara | Full-Stack Developer",
    description:
      "Personal portfolio of Chathura Bandara, an aspiring Full-Stack Developer and UI/UX enthusiast.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Chathura Bandara | Full-Stack Developer",
    description:
      "Personal portfolio of Chathura Bandara, an aspiring Full-Stack Developer and UI/UX enthusiast.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
