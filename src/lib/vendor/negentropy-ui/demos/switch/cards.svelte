<script lang="ts">
  import { Switch, SwitchThumb } from "@fractaldesign/negentropy-ui/switch"

  const settings = [
    { label: "Public profile", description: "Anyone can see your name and photo.", defaultChecked: false },
    { label: "Show activity status", description: "Teammates can see when you're online.", defaultChecked: true },
  ]
</script>

<div class="flex w-full max-w-md flex-col gap-3">
  {#each settings as setting (setting.label)}
    <label class="flex cursor-pointer items-start justify-between gap-4 rounded-lg border border-line bg-surface p-4 transition-colors has-[[data-checked]]:border-accent hover:bg-elevated">
      <span class="flex flex-col gap-1">
        <span class="text-sm font-medium text-fg">{setting.label}</span>
        <span class="text-sm text-muted">{setting.description}</span>
      </span>
      <Switch defaultChecked={setting.defaultChecked}><SwitchThumb /></Switch>
    </label>
  {/each}
</div>
