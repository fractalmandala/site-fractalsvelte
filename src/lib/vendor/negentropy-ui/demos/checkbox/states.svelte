<script lang="ts">
  import { Checkbox, CheckboxIndicator } from "@fractaldesign/negentropy-ui/checkbox"
  import { Check, Minus } from "@lucide/svelte"
</script>

<div class="flex flex-col gap-3">
  <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
    <Checkbox defaultChecked disabled>
      <CheckboxIndicator><Check aria-hidden="true" /></CheckboxIndicator>
    </Checkbox>
    Disabled (always on)
  </label>
  <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
    <Checkbox name="two-factor" defaultChecked readOnly>
      <CheckboxIndicator><Check aria-hidden="true" /></CheckboxIndicator>
    </Checkbox>
    Read-only (managed elsewhere)
  </label>
  <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
    <Checkbox defaultChecked="indeterminate">
      <CheckboxIndicator>
        {#snippet children(state)}
          {#if state.indeterminate}<Minus aria-hidden="true" />{:else}<Check aria-hidden="true" />{/if}
        {/snippet}
      </CheckboxIndicator>
    </Checkbox>
    Indeterminate (a press checks it)
  </label>
</div>
