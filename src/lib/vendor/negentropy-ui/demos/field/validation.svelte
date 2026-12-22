<script lang="ts">
  import {
    Field,
    FieldLabel,
    FieldDescription,
    FieldError,
    FieldControl,
  } from "@fractaldesign/negentropy-ui/field"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let sent = $state("")

  function submit(event: SubmitEvent) {
    event.preventDefault()
    sent = String(new FormData(event.currentTarget as HTMLFormElement).get("email"))
  }
</script>

<form class="flex w-full flex-col gap-4" onsubmit={submit}>
  <Field name="email">
    <FieldLabel>Email</FieldLabel>
    <FieldControl type="email" required autocomplete="email" />
    <FieldDescription>
      {#snippet children(state)}
        {state.valid ? "Looks good." : "We'll send you a confirmation link."}
      {/snippet}
    </FieldDescription>
    <FieldError match="valueMissing">Enter your email address.</FieldError>
    <FieldError match="typeMismatch">Enter an address like hollis@example.com.</FieldError>
  </Field>
  <Field name="website">
    <FieldLabel>Website</FieldLabel>
    <FieldControl type="url" required autocomplete="url" />
    <FieldError />
  </Field>
  <div><Button type="submit">Subscribe</Button></div>
</form>
{#if sent}<p class="text-sm text-success">Subscribed {sent}</p>{/if}
