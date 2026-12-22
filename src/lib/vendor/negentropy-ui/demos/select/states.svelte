<script lang="ts">
  import {
    Select,
    SelectLabel,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
  } from "@fractaldesign/negentropy-ui/select"
  import { ChevronDown } from "@lucide/svelte"
</script>

<div class="flex w-full max-w-64 flex-col gap-3">
  <Select defaultValue="fr" disabled>
    <SelectLabel>Billing country</SelectLabel>
    <SelectTrigger>
      <SelectValue />
      <ChevronDown aria-hidden="true" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="fr">France</SelectItem>
    </SelectContent>
  </Select>

  <Select defaultValue="fr" readOnly>
    <SelectLabel>Shipping from</SelectLabel>
    <SelectTrigger>
      <SelectValue />
      <ChevronDown aria-hidden="true" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="fr">France</SelectItem>
    </SelectContent>
  </Select>

  <Select>
    <SelectLabel>Shipping to</SelectLabel>
    <SelectTrigger>
      <SelectValue>
        {#snippet children(state)}
          {state.label || "Select a country"}
        {/snippet}
      </SelectValue>
      <ChevronDown aria-hidden="true" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="ca">Canada</SelectItem>
      <SelectItem value="dk" disabled>Denmark</SelectItem>
      <SelectItem value="fr">France</SelectItem>
    </SelectContent>
  </Select>
</div>
