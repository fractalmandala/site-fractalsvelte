<script lang="ts">
  import { Textarea } from "@fractaldesign/negentropy-ui/textarea"
</script>

<div class="flex w-80 flex-col gap-3">
  <Textarea disabled aria-label="Disabled" rows={2} defaultValue="Replies are closed for this thread." />
  <Textarea readOnly aria-label="Read only" rows={2} defaultValue="Set by your plan." />
  <Textarea aria-invalid="true" data-invalid aria-label="Invalid" rows={2} defaultValue="Great." />
</div>
