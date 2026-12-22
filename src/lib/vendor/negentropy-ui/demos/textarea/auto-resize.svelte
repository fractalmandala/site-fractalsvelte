<script lang="ts">
  import { Textarea } from "@fractaldesign/negentropy-ui/textarea"
</script>

<div class="flex w-80 flex-col gap-1.5">
  <label for="auto-notes" class="text-sm font-medium text-fg">Notes</label>
  <Textarea id="auto-notes" autoResize resize="none" class="min-h-20 max-h-60" />
  <p class="text-sm text-muted">Your driver sees these notes.</p>
</div>
