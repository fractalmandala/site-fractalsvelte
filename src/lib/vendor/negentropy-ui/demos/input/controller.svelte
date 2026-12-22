<script lang="ts">
  import { Input, createInputController } from "@fractaldesign/negentropy-ui/input"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { Crosshair, Send, Trash2 } from "@lucide/svelte"

  const message = createInputController()
</script>

<div class="flex w-72 flex-col gap-3">
  <Input controller={message} aria-label="Message" />
  <div class="flex flex-wrap gap-2">
    <Button size="sm" tone="outline" onclick={() => message.setValue("On my way!")}>
      <Send aria-hidden="true" /> Quick reply
    </Button>
    <Button size="sm" tone="outline" onclick={() => message.clear()}>
      <Trash2 aria-hidden="true" /> Clear
    </Button>
    <Button size="sm" tone="outline" onclick={() => message.focus()}>
      <Crosshair aria-hidden="true" /> Focus
    </Button>
  </div>
</div>
