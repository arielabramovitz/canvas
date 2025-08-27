'use client'

import { Popover, Slider} from "radix-ui";
import { Button } from "@/components/ui/button";
import { Settings2Icon } from "lucide-react";
import { useCanvasStore } from "@/stores/canvasStore";
import { useEffect, useState } from "react";

export default function ToolThickness() {
  const currentTool = useCanvasStore((state)=>state.currentTool);
  const pencilThickness = useCanvasStore((state)=>state.pencilThickness)
  const eraserThickness = useCanvasStore((state)=>state.eraserThickness)
  const setPencilThickness = useCanvasStore((state)=>state.setPencilThickness)
  const setEraserThickness = useCanvasStore((state)=>state.setEraserThickness)


  const handleValueChange = (newValue: number[])=>{
    if (currentTool==="pencil") {
      setPencilThickness(newValue[0])
    } else {
      setEraserThickness(newValue[0])
    }
  }

  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <Button variant="outline" className="w-6 h-6 bg-gray-100 border-gray-400 hover:bg-gray-200">
          <Settings2Icon className="!w-5 !h-5" />
        </Button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content sideOffset={5} className="w-40 border border-black p-2 rounded-md shadow-md bg-white px-4 py-2">
          <Slider.Root
            className="relative flex items-center select-none touch-none w-full h-5"
            max={64}
            // step={1}
            onValueChange={handleValueChange}
            value={[currentTool==="pencil" ? pencilThickness : eraserThickness]}
          >
            <Slider.Track className="bg-gray-500 relative grow rounded-full h-[3px]">
              <Slider.Range className="absolute bg-blue-500 rounded-full h-full" />
            </Slider.Track>
            <Slider.Thumb className="block w-1.5 h-4 bg-white shadow-lg border border-gray-500 rounded-xs hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </Slider.Root>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
