<script lang="ts">
  import { RadioGroup, Radio, RadioIndicator } from "@fractaldesign/negentropy-ui/radio"
</script>

<RadioGroup defaultValue="md" aria-label="Size" class="flex-row gap-6">
  <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
    <Radio size="sm" value="sm"><RadioIndicator /></Radio>
    Small
  </label>
  <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
    <Radio size="md" value="md"><RadioIndicator /></Radio>
    Medium
  </label>
  <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
    <Radio size="lg" value="lg"><RadioIndicator /></Radio>
    Large
  </label>
</RadioGroup>
