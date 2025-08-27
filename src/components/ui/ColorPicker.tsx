import { Popover } from "radix-ui";
import {Button} from "@/components/ui/button";
import {SquareIcon} from "lucide-react"
import {HexColorPicker} from "react-colorful"
import {useCanvasStore} from "@/stores/canvasStore";


export default function ColorPicker() {
    const currentColor = useCanvasStore((state)=>state.currentColor)
    const setCurrentColor = useCanvasStore((state)=>state.setCurrentColor)

    return (
        <Popover.Root >
            <Popover.Trigger asChild>
                <Button  variant="outline" className="w-6 h-6 bg-gray-100 border-gray-400 hover:bg-gray-200">
                    <SquareIcon stroke={currentColor} fill={currentColor} className="!w-5 !h-5"/>
                </Button>
            </Popover.Trigger>
            <Popover.Portal>
                <Popover.Content
                    className="custom border border-black p-2 rounded-md shadow-md bg-white"
                    sideOffset={5}
                >
                        <HexColorPicker
                            color={currentColor}
                            onChange={setCurrentColor}
                            style={{gap: "0.25rem"}}
                        />
                </Popover.Content>
            </Popover.Portal>
        </Popover.Root>


    );
}