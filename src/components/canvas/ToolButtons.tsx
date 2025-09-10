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
                                ? "btn-base-toggle"
                                : "btn-base"
                            }`}
          key={index}
          onClick={() => setChosen(tool.name)}
        >
          <tool.icon
            className={`btn-icon ${ToolMap[chosen as keyof typeof ToolMap] === index ? "btn-icon-toggle" : " "}`}
          />
        </Button>
      ))}
    </Flex>
  );
}
