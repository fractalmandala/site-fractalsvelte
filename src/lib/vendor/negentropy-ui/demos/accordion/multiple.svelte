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
  <Accordion multiple defaultValue={["notifications"]}>
    <AccordionItem value="notifications">
      <AccordionHeader>
        <AccordionTrigger>Notifications<ChevronDown aria-hidden="true" /></AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel><div class="pb-3">Choose what we email you about.</div></AccordionPanel>
    </AccordionItem>
    <AccordionItem value="privacy">
      <AccordionHeader>
        <AccordionTrigger>Privacy<ChevronDown aria-hidden="true" /></AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel><div class="pb-3">Two-factor authentication and signed-in devices.</div></AccordionPanel>
    </AccordionItem>
    <AccordionItem value="billing">
      <AccordionHeader>
        <AccordionTrigger>Billing<ChevronDown aria-hidden="true" /></AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel><div class="pb-3">Update your payment method and download invoices.</div></AccordionPanel>
    </AccordionItem>
  </Accordion>
</div>
