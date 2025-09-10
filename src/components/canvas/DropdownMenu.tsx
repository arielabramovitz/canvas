import {
  Button,
  DropdownMenu as DropDown,

} from "@radix-ui/themes";

export default function DropdownMenu() {
  return (
    <DropDown.Root>
      <DropDown.Trigger>
        <Button variant="outline" className="btn-base">
          <DropDown.TriggerIcon className="btn-icon"/>
          File
        </Button>
      </DropDown.Trigger>
      <DropDown.Content>
        <DropDown.Item>
          <Button variant="ghost">New</Button>
        </DropDown.Item>
      </DropDown.Content>
    </DropDown.Root>
  );
}
