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
      Release notes
      <ChevronDown aria-hidden="true" />
    </CollapsibleTrigger>
    <CollapsiblePanel>
      <ul class="list-disc space-y-1 pb-1 pl-5">
        <li>Search now matches file contents, not only names.</li>
        <li>Shared links remember the folder they were opened from.</li>
        <li>Uploads resume after the connection drops.</li>
      </ul>
    </CollapsiblePanel>
  </Collapsible>
</div>
