<script lang="ts">
  import {
    SegmentedControl,
    SegmentedControlItem,
    SegmentedControlIndicator,
  } from "@fractaldesign/negentropy-ui/segmented-control"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let saved = $state("")

  function onSubmit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    saved = "theme=" + data.get("theme")
  }
</script>

<form class="flex flex-col items-center gap-3" onsubmit={onSubmit}>
  <SegmentedControl name="theme" required defaultValue="system" aria-label="Theme">
    <SegmentedControlIndicator />
    <SegmentedControlItem value="light">Light</SegmentedControlItem>
    <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
    <SegmentedControlItem value="system">System</SegmentedControlItem>
  </SegmentedControl>
  <div class="flex gap-2">
    <Button size="sm" type="submit">Save</Button>
    <Button size="sm" tone="outline" type="reset">Reset</Button>
  </div>
  <p class="font-mono text-xs text-muted">{saved || "nothing saved yet"}</p>
</form>
