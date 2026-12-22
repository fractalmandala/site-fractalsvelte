<script lang="ts">
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let presses = $state(0)
</script>

<Button onclick={() => presses++}>Pressed {presses} times</Button>
