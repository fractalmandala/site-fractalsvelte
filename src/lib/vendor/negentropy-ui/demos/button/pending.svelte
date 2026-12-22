<script lang="ts">
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { LoaderCircle, Save } from "@lucide/svelte"

  const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
</script>

<Button onclick={() => wait(1500)} pendingAnnouncement="Saving">
  <Save data-show="idle" aria-hidden="true" />
  <LoaderCircle data-show="pending" class="animate-spin" aria-hidden="true" />
  Save
</Button>
