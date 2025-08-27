"use client";

import Canvas from "@/components/canvas/Canvas";
import Toolbar from "@/components/ui/Toolbar";
import { Box, Flex } from "@radix-ui/themes";


export default function Home() {
  return (
    <Flex gap="2" direction="column" className="p-2 h-screen">
      <Toolbar />
      <Canvas/>
    </Flex>
  );
}
