<script lang="ts">
  import { RadioGroup, Radio, RadioIndicator } from "@fractaldesign/negentropy-ui/radio"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let value = $state<string | null>("pro")
</script>

<div class="flex w-full max-w-xs flex-col gap-3">
  <Button size="sm" tone="outline" onclick={() => (value = "team")}>Choose Team</Button>
  <RadioGroup bind:value aria-label="Plan">
    <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
      <Radio value="starter"><RadioIndicator /></Radio>
      Starter
    </label>
    <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
      <Radio value="pro"><RadioIndicator /></Radio>
      Pro
    </label>
    <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
      <Radio value="team"><RadioIndicator /></Radio>
      Team
    </label>
  </RadioGroup>
  <p class="text-sm text-muted">Selected: {value ?? "none"}</p>
</div>
