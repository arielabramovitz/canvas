import { JSX } from "react";
import { useCanvasStore } from "@/stores/canvasStore";
import { tools } from "@/util/consts";
import { Flex } from "@radix-ui/themes";
import { Button } from "@/components/ui/button";
import { Tool, ToolMap } from "@/util/types";

export default function ToolButtons() {
  const chosen = useCanvasStore((state) => state.currentTool);
  const setChosen = useCanvasStore((state) => state.setCurrentTool);
  const currentColor = useCanvasStore((state) => state.currentColor);

  return (
    <Flex className="pl-2" gap="2" align="center">
      {tools.map((tool: Tool, index) => (
        <Button
          aria-label={tool.name}
          variant="outline"
          size="icon"
          className={`
                            transition-colors duration-200 h-6 w-6
                            ${
                              ToolMap[chosen as keyof typeof ToolMap] === index
                                ? "bg-gray-600 text-white border-gray-600 hover:bg-gray-500"
                                : "bg-gray-100 border-gray-400 hover:bg-gray-200"
                            }`}
          key={index}
          onClick={() => setChosen(tool.name)}
        >
          <tool.icon
            className={`!h-4 !w-4 ${ToolMap[chosen as keyof typeof ToolMap] === index ? "stroke-white" : " stroke-black"}`}
          />
        </Button>
      ))}
    </Flex>
  );
}
