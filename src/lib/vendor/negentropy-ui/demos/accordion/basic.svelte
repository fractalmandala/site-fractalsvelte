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
  <Accordion defaultValue={["shipping"]}>
    <AccordionItem value="shipping">
      <AccordionHeader>
        <AccordionTrigger>
          What are your shipping options?
          <ChevronDown aria-hidden="true" />
        </AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel>
        <div class="pb-3">Standard, express and overnight. Orders over $50 ship free.</div>
      </AccordionPanel>
    </AccordionItem>
    <AccordionItem value="returns">
      <AccordionHeader>
        <AccordionTrigger>
          What is your return policy?
          <ChevronDown aria-hidden="true" />
        </AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel>
        <div class="pb-3">Return any unused item within 30 days for a full refund.</div>
      </AccordionPanel>
    </AccordionItem>
  </Accordion>
</div>
