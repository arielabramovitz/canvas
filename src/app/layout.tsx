import "./globals.css";
import { Theme } from "@radix-ui/themes";
import AuthProvider from "@/providers/AuthProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="">
        <AuthProvider>
          <Theme accentColor="gray" appearance="light">
            {children}
          </Theme>
        </AuthProvider>
      </body>
    </html>
  );
}
