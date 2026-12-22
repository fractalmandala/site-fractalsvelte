<script lang="ts">
  import { Waterfall, type WaterfallData } from "@fractaldesign/negentropy-ui/waterfall"

  const buildSteps: WaterfallData = [
    { value: "install", label: "install", start: 0, duration: 2400 },
    { value: "lint", label: "lint", start: 2400, duration: 900 },
    { value: "test", label: "test", start: 3300, duration: 4100 },
    { value: "bundle", label: "bundle", start: 7400, duration: 1800 },
  ]

  let selected = $state<string | null>("test")
</script>

<div class="w-full space-y-3">
  <Waterfall aria-label="Build steps" items={buildSteps} bind:value={selected} />
  <p class="text-sm text-muted">
    Selected: <span class="font-mono text-fg">{selected ?? "none"}</span>
  </p>
</div>
