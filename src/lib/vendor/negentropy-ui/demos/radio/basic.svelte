<script lang="ts">
  import { RadioGroup, Radio, RadioIndicator } from "@fractaldesign/negentropy-ui/radio"
</script>

<div class="w-full max-w-xs">
  <RadioGroup defaultValue="standard" aria-label="Shipping speed">
    <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
      <Radio value="standard"><RadioIndicator /></Radio>
      Standard
    </label>
    <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
      <Radio value="express"><RadioIndicator /></Radio>
      Express
    </label>
    <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
      <Radio value="overnight"><RadioIndicator /></Radio>
      Overnight
    </label>
  </RadioGroup>
</div>
