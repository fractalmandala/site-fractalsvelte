<script lang="ts">
  import { Input } from "@fractaldesign/negentropy-ui/input"
</script>

<div class="flex w-64 flex-col gap-3">
  <Input disabled aria-label="Disabled" defaultValue="Disabled" />
  <Input readOnly aria-label="Read only" defaultValue="Read only" />
  <Input required aria-label="Required" />
</div>
