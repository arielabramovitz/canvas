import { Theme } from "@radix-ui/themes";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="">
        <Theme accentColor="gray" appearance="light">{children}</Theme>
      </body>
    </html>
  );
}
