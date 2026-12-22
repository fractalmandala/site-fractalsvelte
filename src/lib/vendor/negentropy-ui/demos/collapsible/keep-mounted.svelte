<script lang="ts">
  import {
    Collapsible,
    CollapsibleTrigger,
    CollapsiblePanel,
  } from "@fractaldesign/negentropy-ui/collapsible"
  import { ChevronDown } from "@lucide/svelte"
</script>

<div class="w-full max-w-sm">
  <Collapsible variant="card">
    <CollapsibleTrigger>
      Add a delivery note
      <ChevronDown aria-hidden="true" />
    </CollapsibleTrigger>
    <CollapsiblePanel keepMounted>
      <div class="space-y-1 pb-1">
        <label for="delivery-note" class="text-xs font-medium text-muted">Delivery note</label>
        <textarea
          id="delivery-note"
          rows={3}
          class="w-full rounded-md border border-line bg-bg px-3 py-2 text-sm text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        ></textarea>
      </div>
    </CollapsiblePanel>
  </Collapsible>
</div>
