import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tebi Njeik · Full-stack Developer",
  description:
    "Full-stack developer from Cameroon. I build web apps, mobile apps, and ERP customizations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="ff-body">{children}</body>
    </html>
  );
}
