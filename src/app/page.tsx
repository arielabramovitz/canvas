"use client";

import Canvas from "@/components/canvas/Canvas";
import Toolbar from "@/components/canvas/Toolbar";
import { Box, Flex } from "@radix-ui/themes";
import { useAuthStore } from "@/stores/authStore";
import AuthPage from "@/components/auth/AuthPage";
import ConfirmEmail from "@/components/auth/ConfirmEmail";

export default function Home() {
  const user = useAuthStore((state) => state.user);
  return (
    <>
      {!user ? (
          <div className="h-full min-h-screen">
              <AuthPage />
          </div>
      ) : (
        <Flex gap="2" direction="column" className="p-8 h-screen">
          <Toolbar />
          <Canvas />
        </Flex>
      )}
    </>
  );
}
