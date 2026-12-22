<script lang="ts">
  import { Button } from "@fractaldesign/negentropy-ui/button"
</script>

<Button tone="outline">
  {#snippet render({ props })}
    <a {...props} href="/negentropy-ui/tabs">Go to Tabs</a>
  {/snippet}
</Button>
