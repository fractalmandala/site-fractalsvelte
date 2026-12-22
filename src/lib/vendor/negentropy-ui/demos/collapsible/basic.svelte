<script lang="ts">
  import {
    Collapsible,
    CollapsibleTrigger,
    CollapsiblePanel,
  } from "@fractaldesign/negentropy-ui/collapsible"
  import { ChevronDown } from "@lucide/svelte"
</script>

<div class="w-full max-w-sm">
  <Collapsible>
    <CollapsibleTrigger>
      Order #4189
      <ChevronDown aria-hidden="true" />
    </CollapsibleTrigger>
    <CollapsiblePanel>
      <div class="pb-1">2 × Linen shirt, 1 × Canvas tote. Total $84.00.</div>
    </CollapsiblePanel>
  </Collapsible>
</div>
