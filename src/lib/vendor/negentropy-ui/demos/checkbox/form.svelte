<script lang="ts">
  import { Checkbox, CheckboxIndicator } from "@fractaldesign/negentropy-ui/checkbox"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { Check } from "@lucide/svelte"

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
      <Checkbox name="terms" value="yes" required>
        <CheckboxIndicator><Check aria-hidden="true" /></CheckboxIndicator>
      </Checkbox>
      Accept terms and conditions
    </label>
    <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
      <Checkbox name="newsletter" value="weekly" defaultChecked>
        <CheckboxIndicator><Check aria-hidden="true" /></CheckboxIndicator>
      </Checkbox>
      Send me the weekly newsletter
    </label>
    <div class="flex gap-2">
      <Button type="submit" size="sm">Create account</Button>
      <Button type="reset" size="sm" tone="outline">Reset</Button>
    </div>
  </form>
  <p class="text-sm text-muted">Submitted: {submitted || "not yet"}</p>
</div>
