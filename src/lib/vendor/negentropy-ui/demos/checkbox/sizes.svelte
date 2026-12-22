<script lang="ts">
  import { Checkbox, CheckboxIndicator } from "@fractaldesign/negentropy-ui/checkbox"
  import { Check } from "@lucide/svelte"
</script>

<div class="flex flex-col gap-3">
  <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
    <Checkbox size="sm" defaultChecked>
      <CheckboxIndicator><Check aria-hidden="true" /></CheckboxIndicator>
    </Checkbox>
    Small
  </label>
  <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
    <Checkbox size="md" defaultChecked>
      <CheckboxIndicator><Check aria-hidden="true" /></CheckboxIndicator>
    </Checkbox>
    Medium
  </label>
  <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
    <Checkbox size="lg" defaultChecked>
      <CheckboxIndicator><Check aria-hidden="true" /></CheckboxIndicator>
    </Checkbox>
    Large
  </label>
</div>
