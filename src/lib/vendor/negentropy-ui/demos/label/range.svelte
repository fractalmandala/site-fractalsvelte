<script lang="ts">
  import { Label } from "@fractaldesign/negentropy-ui/label"

  const inputClass =
    "h-9 w-full rounded-md border border-line bg-surface px-3 text-sm text-fg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50"
</script>

<div class="flex w-full max-w-xs flex-col gap-2">
  <Label for="volume">Volume</Label>
  <input id="volume" type="range" min="0" max="100" value="75" class="w-full accent-accent" />
</div>
