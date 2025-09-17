"use client";

import "./globals.css";
import { Theme, Button, Box, Inset, Flex } from "@radix-ui/themes";
import AuthProvider from "@/providers/AuthProvider";
import { useAuthStore } from "@/stores/authStore";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import Sidebar from "@/components/layout/Sidebar";
import { ActivityIcon } from "lucide-react";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = useAuthStore((state) => state.user);

  return (
    <html lang="en">
      <body className="">
        <AuthProvider>
          <Theme accentColor="gray" appearance="light">
            {!user ? (
              <div>{children}</div>
            ) : (
              <PanelGroup direction="horizontal">
                <Panel minSize={2} maxSize={15} defaultSize={10}>
                  <Sidebar />
                </Panel>

                <PanelResizeHandle className="bg-gray-200 hover:bg-gray-300 w-2 cursor-col-resize flex justify-center items-center">
                  <Box
                    asChild
                    className="absolute border-1 border-black rounded-sm"
                  >
                    <ActivityIcon className="bg-white" />
                  </Box>
                </PanelResizeHandle>
                <Panel className="">{children}</Panel>
              </PanelGroup>
            )}
          </Theme>
        </AuthProvider>
      </body>
    </html>
  );
}
