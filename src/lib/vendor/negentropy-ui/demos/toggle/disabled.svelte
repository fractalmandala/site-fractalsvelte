<script lang="ts">
  import { Bold, Italic, Underline, Pin } from "@lucide/svelte"
  import { Toggle, ToggleGroup, ToggleIcon } from "@fractaldesign/negentropy-ui/toggle"
</script>

<div class="flex flex-col gap-4">
  <ToggleGroup multiple disabled defaultValue={["bold"]} aria-label="Text formatting">
    <Toggle value="bold" tone="ghost" size="icon" aria-label="Bold">
      <ToggleIcon><Bold /></ToggleIcon>
    </Toggle>
    <Toggle value="italic" tone="ghost" size="icon" aria-label="Italic">
      <ToggleIcon><Italic /></ToggleIcon>
    </Toggle>
    <Toggle value="underline" tone="ghost" size="icon" aria-label="Underline">
      <ToggleIcon><Underline /></ToggleIcon>
    </Toggle>
  </ToggleGroup>
  <div class="flex flex-col gap-1.5">
    <Toggle disabled focusableWhenDisabled aria-describedby="pin-hint">
      <ToggleIcon><Pin /></ToggleIcon>
      Pin
    </Toggle>
    <p id="pin-hint" class="text-sm text-muted">Only owners can pin messages.</p>
  </div>
</div>
