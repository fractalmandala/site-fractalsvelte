<script lang="ts">
  import { RadioGroup, Radio, RadioIndicator } from "@fractaldesign/negentropy-ui/radio"
</script>

<div class="flex flex-col gap-6">
  <RadioGroup defaultValue="light" disabled aria-label="Theme">
    <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
      <Radio value="light"><RadioIndicator /></Radio>
      Light
    </label>
    <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
      <Radio value="dark"><RadioIndicator /></Radio>
      Dark
    </label>
  </RadioGroup>
  <RadioGroup defaultValue="daily" aria-label="Backups">
    <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
      <Radio value="hourly" disabled><RadioIndicator /></Radio>
      Hourly (needs Pro)
    </label>
    <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
      <Radio value="daily"><RadioIndicator /></Radio>
      Daily
    </label>
    <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
      <Radio value="weekly"><RadioIndicator /></Radio>
      Weekly
    </label>
  </RadioGroup>
</div>
