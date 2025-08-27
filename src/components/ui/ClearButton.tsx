import { Dialog, Flex } from "@radix-ui/themes";
import { Button } from "@/components/ui/button";
import { BrushCleaningIcon } from "lucide-react";
import { useState } from "react";
import { useCanvasStore } from "@/stores/canvasStore";

export default function ClearButton() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const clear = useCanvasStore((state) => state.clear);

  return (
    <Dialog.Root open={dialogOpen}>
      <Dialog.Trigger>
        <Button
          onClick={() => {
            setDialogOpen(!dialogOpen);
          }}
          variant="outline"
          className="w-6 h-6 bg-gray-100 border-gray-400 hover:bg-gray-200"
        >
          <BrushCleaningIcon stroke="black" className="!h-5 !w-5" />
        </Button>
      </Dialog.Trigger>
      <Dialog.Content className="">
        <Flex direction="column" align="center" justify="center">
          <Dialog.Title className="">Clear</Dialog.Title>
          <Dialog.Description className="py-8">
            Are you sure you want to clear the canvas?
          </Dialog.Description>
          <Flex gap="0.5rem">
            <Button
              onClick={() => {
                clear();
                setDialogOpen(false);
              }}
            >
              Confirm
            </Button>
            <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          </Flex>
        </Flex>
      </Dialog.Content>
    </Dialog.Root>
  );
}
