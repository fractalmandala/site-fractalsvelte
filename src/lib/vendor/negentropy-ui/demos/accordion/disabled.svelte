<script lang="ts">
  import {
    Accordion,
    AccordionItem,
    AccordionHeader,
    AccordionTrigger,
    AccordionPanel,
  } from "@fractaldesign/negentropy-ui/accordion"
  import { ChevronDown } from "@lucide/svelte"
</script>

<div class="w-full max-w-md">
  <Accordion>
    <AccordionItem value="access">
      <AccordionHeader>
        <AccordionTrigger>Can I see my order history?<ChevronDown aria-hidden="true" /></AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel><div class="pb-3">Every order from the last five years is in your account.</div></AccordionPanel>
    </AccordionItem>
    <AccordionItem value="premium" disabled>
      <AccordionHeader>
        <AccordionTrigger>Premium features<ChevronDown aria-hidden="true" /></AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel><div class="pb-3">Priority support and early access.</div></AccordionPanel>
    </AccordionItem>
  </Accordion>
</div>
