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
  <Accordion collapsible={false} defaultValue={["overview"]}>
    <AccordionItem value="overview">
      <AccordionHeader>
        <AccordionTrigger>Overview<ChevronDown aria-hidden="true" /></AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel><div class="pb-3">The project, its goals and its owners.</div></AccordionPanel>
    </AccordionItem>
    <AccordionItem value="timeline">
      <AccordionHeader>
        <AccordionTrigger>Timeline<ChevronDown aria-hidden="true" /></AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel><div class="pb-3">Kickoff in March, beta in June, launch in September.</div></AccordionPanel>
    </AccordionItem>
  </Accordion>
</div>
