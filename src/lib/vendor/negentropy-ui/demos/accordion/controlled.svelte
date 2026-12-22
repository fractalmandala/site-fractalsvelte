<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    AccordionHeader,
    AccordionTrigger,
    AccordionPanel,
  } from "@fractaldesign/negentropy-ui/accordion"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { ChevronDown } from "@lucide/svelte"

  let value = $state<string[]>(["account"])
</script>

<div class="w-full max-w-md space-y-3">
  <Button size="sm" tone="outline" onclick={() => (value = ["security"])}>
    Review security
  </Button>
  <Accordion bind:value multiple>
    <AccordionItem value="account">
      <AccordionHeader>
        <AccordionTrigger>Account<ChevronDown aria-hidden="true" /></AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel><div class="pb-3">Your name, email and profile photo.</div></AccordionPanel>
    </AccordionItem>
    <AccordionItem value="security">
      <AccordionHeader>
        <AccordionTrigger>Security<ChevronDown aria-hidden="true" /></AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel><div class="pb-3">Password, passkeys and two-factor authentication.</div></AccordionPanel>
    </AccordionItem>
  </Accordion>
  <p class="text-xs text-faint">Open: {value.join(", ") || "none"}</p>
</div>
