<script lang="ts">
  import { Switch, SwitchThumb } from "@fractaldesign/negentropy-ui/switch"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let submitted = $state("")

  function onSubmit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
    event.preventDefault()
    const entries = [...new FormData(event.currentTarget)].map(([name, value]) => name + "=" + value)
    submitted = entries.length ? entries.join("&") : "nothing"
  }
</script>

<div class="w-full max-w-sm space-y-3">
  <form class="flex flex-col gap-3" onsubmit={onSubmit}>
    <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
      Product updates
      <Switch name="updates"><SwitchThumb /></Switch>
    </label>
    <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
      Weekly digest
      <Switch name="digest" value="weekly" defaultChecked><SwitchThumb /></Switch>
    </label>
    <div class="flex gap-2">
      <Button type="submit" size="sm">Save</Button>
      <Button type="reset" size="sm" tone="outline">Reset</Button>
    </div>
  </form>
  <p class="text-sm text-muted">Submitted: {submitted || "not yet"}</p>
</div>
