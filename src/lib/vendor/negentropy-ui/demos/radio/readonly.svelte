<script lang="ts">
  import { RadioGroup, Radio, RadioIndicator } from "@fractaldesign/negentropy-ui/radio"
</script>

<div class="w-full max-w-xs">
  <RadioGroup defaultValue="pro" readOnly aria-label="Your plan">
    <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
      <Radio value="free"><RadioIndicator /></Radio>
      Free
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
</div>
