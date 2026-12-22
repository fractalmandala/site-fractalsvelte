<script lang="ts">
  import { Textarea } from "@fractaldesign/negentropy-ui/textarea"

  let sent = $state("")
</script>

<div class="flex w-80 flex-col gap-1.5">
  <label for="shortcut-reply" class="text-sm font-medium text-fg">Reply</label>
  <Textarea
    id="shortcut-reply"
    rows={3}
    submitShortcut="mod+enter"
    onSubmit={(value) => (sent = value)}
  />
  <p class="text-sm text-muted">
    {sent ? "Sent: " + sent : "Press Cmd/Ctrl+Enter to send. Enter adds a line."}
  </p>
</div>
