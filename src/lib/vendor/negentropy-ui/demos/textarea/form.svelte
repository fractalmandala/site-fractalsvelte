<script lang="ts">
  import { Textarea, createInputController } from "@fractaldesign/negentropy-ui/textarea"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { Send, Trash2 } from "@lucide/svelte"

  const message = createInputController()
  let log = $state("")

  function onsubmit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    log = "Sent: " + data.get("message")
    message.clear()
  }
</script>

<form class="flex w-80 flex-col gap-3" {onsubmit}>
  <div class="flex flex-col gap-1.5">
    <label for="form-message" class="text-sm font-medium text-fg">Message</label>
    <Textarea id="form-message" name="message" controller={message} required rows={3} />
  </div>
  <div class="flex gap-2">
    <Button type="submit" size="sm"><Send aria-hidden="true" /> Send</Button>
    <Button type="button" size="sm" tone="outline" onclick={() => message.clear()}>
      <Trash2 aria-hidden="true" /> Clear
    </Button>
  </div>
  <p class="text-sm text-muted">{log}</p>
</form>
