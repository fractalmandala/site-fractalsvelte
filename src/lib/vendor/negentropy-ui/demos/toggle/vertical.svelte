<script lang="ts">
  import { Toggle, ToggleGroup } from "@fractaldesign/negentropy-ui/toggle"
</script>

<ToggleGroup orientation="vertical" defaultValue={["layers"]} aria-label="Panel">
  <Toggle value="layers" tone="ghost">Layers</Toggle>
  <Toggle value="history" tone="ghost">History</Toggle>
  <Toggle value="comments" tone="ghost">Comments</Toggle>
</ToggleGroup>
