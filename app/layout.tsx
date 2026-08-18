import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "24SHOOTS",
  description: "24SHOOTS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
