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
  <Accordion variant="cards" defaultValue={["one"]}>
    <AccordionItem value="one">
      <AccordionHeader>
        <AccordionTrigger>Why animate the height?<ChevronDown aria-hidden="true" /></AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel><div class="pb-3">So the content below slides instead of jumping.</div></AccordionPanel>
    </AccordionItem>
    <AccordionItem value="two">
      <AccordionHeader>
        <AccordionTrigger>Where does the height come from?<ChevronDown aria-hidden="true" /></AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel><div class="pb-3">The panel measures itself into a CSS variable.</div></AccordionPanel>
    </AccordionItem>
  </Accordion>
</div>
