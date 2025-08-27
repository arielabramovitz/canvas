"use client";

import { Flex, Heading } from "@radix-ui/themes";
import ToolButtons from "@/components/ui/ToolButtons";
import ColorPicker from "@/components/ui/ColorPicker";
import DropdownMenu from "@/components/ui/DropdownMenu";
import ToolThickness from "@/components/ui/ToolThickness";
import { Button } from "@/components/ui/button";
import { UndoIcon, RedoIcon } from "lucide-react";
import { useCanvasStore } from "@/stores/canvasStore";
import ClearButton from "@/components/ui/ClearButton";

export default function Toolbar() {
  const undo = useCanvasStore((state) => state.undo);
  const redo = useCanvasStore((state) => state.redo);
  const undoneStrokes = useCanvasStore((state) => state.undoneStrokes);
  const strokes = useCanvasStore((state) => state.strokes);

  return (
    <Flex
      className="h-12 border-1 border-black rounded-md shadow-md pr-4"
      justify="between"
      align="center"
    >
      {/* Toolbar Left */}
      <Flex align="center" gap="2">
        <ToolButtons />
        <ToolThickness />
        <ColorPicker />
        <ClearButton />
        <Button
          variant="outline"
          className="w-6 h-6 bg-gray-100 border-gray-400 hover:bg-gray-200"
          onClick={undo}
          disabled={strokes.length === 0}>
          <UndoIcon stroke="black" className="!h-5 !w-5"/>
        </Button>
        <Button
          variant="outline"
          className="w-6 h-6 bg-gray-100 border-gray-400 hover:bg-gray-200"
          onClick={redo}
          disabled={undoneStrokes.length === 0}>
          <RedoIcon  stroke="black" className="!h-5 !w-5" />
        </Button>
      </Flex>
      {/* Toolbar Center */}
      <Flex>
        <Heading>Title</Heading>
      </Flex>
      {/* Toolbar Right */}
      <Flex className="">
        <DropdownMenu />
      </Flex>
    </Flex>
  );
}
