"use client";

import { Flex, Heading } from "@radix-ui/themes";
import ToolButtons from "@/components/canvas/ToolButtons";
import ColorPicker from "@/components/canvas/ColorPicker";
import DropdownMenu from "@/components/canvas/DropdownMenu";
import ToolThickness from "@/components/canvas/ToolThickness";
import { Button } from "@/components/ui/button";
import { UndoIcon, RedoIcon } from "lucide-react";
import { useCanvasStore } from "@/stores/canvasStore";
import ClearButton from "@/components/canvas/ClearButton";

export default function Toolbar() {
  const undo = useCanvasStore((state) => state.undo);
  const redo = useCanvasStore((state) => state.redo);
  const undoneStrokes = useCanvasStore((state) => state.undoneStrokes);
  const strokes = useCanvasStore((state) => state.strokes);

  return (
    <Flex
      className="h-12 border-1 bg-white rounded-b-none border-black rounded-md shadow-md pr-4"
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
          className="btn-base"
          onClick={undo}
          disabled={strokes.length === 0}>
          <UndoIcon className="btn-icon"/>
        </Button>
        <Button
          variant="outline"
          className="btn-base"
          onClick={redo}
          disabled={undoneStrokes.length === 0}>
          <RedoIcon  className="btn-icon" />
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
