<script lang="ts">
  import { RadioGroup, Radio, RadioIndicator } from "@fractaldesign/negentropy-ui/radio"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let submitted = $state("")

  function onSubmit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
    event.preventDefault()
    submitted = String(new FormData(event.currentTarget).get("shipping") ?? "nothing")
  }
</script>

<div class="w-full max-w-sm space-y-3">
  <form class="flex flex-col gap-3" onsubmit={onSubmit}>
    <RadioGroup name="shipping" required defaultValue="standard" aria-label="Shipping speed">
      <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
        <Radio value="standard"><RadioIndicator /></Radio>
        Standard — free, 5 to 7 days
      </label>
      <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
        <Radio value="express"><RadioIndicator /></Radio>
        Express — $9, 2 days
      </label>
    </RadioGroup>
    <div class="flex gap-2">
      <Button type="submit" size="sm">Continue</Button>
      <Button type="reset" size="sm" tone="outline">Reset</Button>
    </div>
  </form>
  <p class="text-sm text-muted">Submitted: {submitted || "not yet"}</p>
</div>
