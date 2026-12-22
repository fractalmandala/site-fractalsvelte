<script lang="ts">
  import {
    Collapsible,
    CollapsibleTrigger,
    CollapsiblePanel,
  } from "@fractaldesign/negentropy-ui/collapsible"
  import { ChevronDown } from "@lucide/svelte"
</script>

<div class="w-full max-w-sm">
  <Collapsible variant="card" disabled>
    <CollapsibleTrigger>
      Gift options
      <ChevronDown aria-hidden="true" />
    </CollapsibleTrigger>
    <CollapsiblePanel>
      <div class="pb-1">Add a gift message and wrapping.</div>
    </CollapsiblePanel>
  </Collapsible>
</div>
