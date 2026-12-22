<script lang="ts">
  import { Section, CodeBlock, PropsTable } from "#lib/docs/negentropy-kit/index.js"
  import DemoShow from "#lib/docs/negentropy-kit/DemoShow.svelte"
  import PaginationBasic from "../../demos/pagination/basic.svelte"
  import paginationBasicRaw from "../../demos/pagination/basic.svelte?raw"
  import PaginationControlledWithTotal from "../../demos/pagination/controlled-with-total.svelte"
  import paginationControlledWithTotalRaw from "../../demos/pagination/controlled-with-total.svelte?raw"
  import PaginationFirstAndLast from "../../demos/pagination/first-and-last.svelte"
  import paginationFirstAndLastRaw from "../../demos/pagination/first-and-last.svelte?raw"
  import PaginationLinkVariants from "../../demos/pagination/link-variants.svelte"
  import paginationLinkVariantsRaw from "../../demos/pagination/link-variants.svelte?raw"
  import { variantRows, rootRows, linkRows, stepRows, listRows } from "../data/pagination"

  const installCode = `import {
  Pagination,
  PaginationList,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationFirst,
  PaginationLast,
  PaginationEllipsis,
} from "@fractaldesign/negentropy-ui/pagination"`

  const usageCode = `<script lang="ts">
  import { ChevronLeft, ChevronRight, Ellipsis } from "@lucide/svelte"
  import {
    Pagination,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationList,
    PaginationNext,
    PaginationPrevious,
  } from "@fractaldesign/negentropy-ui/pagination"
<\/script>

<Pagination aria-label="Pagination" pageCount={10}>
  <PaginationList>
    {#snippet children(state)}
      <PaginationItem>
        <PaginationPrevious>
          <ChevronLeft aria-hidden="true" />
          <span class="sr-only">Previous</span>
        </PaginationPrevious>
      </PaginationItem>
      {#each state.items as item (item)}
        <PaginationItem>
          {#if typeof item === "number"}
            <PaginationLink page={item} />
          {:else}
            <PaginationEllipsis><Ellipsis aria-hidden="true" /></PaginationEllipsis>
          {/if}
        </PaginationItem>
      {/each}
      <PaginationItem>
        <PaginationNext>
          <span class="sr-only">Next</span>
          <ChevronRight aria-hidden="true" />
        </PaginationNext>
      </PaginationItem>
    {/snippet}
  </PaginationList>
</Pagination>`
</script>

<DemoShow
  title="Basic"
  description="Choose a page, or use Previous and Next. Steps at an end stay focusable but do nothing."
  source={paginationBasicRaw}
  component={PaginationBasic}
/>

<Section id="installation" title="Installation">

Import the parts from Negentropy UI. They wrap
`@ui-sdk/svelte/pagination`.

<CodeBlock code={installCode} lang="ts" />

</Section>

<Section id="usage" title="Usage">

Name the navigation with `aria-label`, then render the list's `children`
snippet: its `state.items` holds page numbers and the strings
`"ellipsis-start"` / `"ellipsis-end"`. Render a link for each number and an
ellipsis for each gap, keyed by the item itself so a page keeps its element as
the range moves.

<CodeBlock code={usageCode} />

</Section>

<Section id="demos" title="Demos">

<DemoShow
  title="Controlled with total"
  description="bind:page controls the pagination; total and pageSize compute the page count."
  source={paginationControlledWithTotalRaw}
  component={PaginationControlledWithTotal}
/>

<DemoShow
  title="First and Last"
  description="PaginationFirst and PaginationLast jump to the ends; siblings={2} widens the window."
  source={paginationFirstAndLastRaw}
  component={PaginationFirstAndLast}
/>

<DemoShow
  title="Link variants"
  description="variant on PaginationLink styles the current page: soft, solid or outline."
  source={paginationLinkVariantsRaw}
  component={PaginationLinkVariants}
/>

</Section>

<Section id="variants" title="Variants">

<PropsTable caption="PaginationLink variant" rows={variantRows} />

State attributes for styling: `data-current` (with `aria-current="page"`) on the
current link, and `data-disabled` (with `aria-disabled`) on a step at its end.
The root, list, items and ellipsis have none.

With `getHref`, links and steps render as anchors that work before JavaScript
loads; without it they are buttons. A step at its end loses its `href` but stays
in the tab order as a button.

</Section>

<Section id="api" title="API reference">

<PropsTable caption="Pagination (root)" rows={rootRows} />

<PropsTable caption="PaginationLink" rows={linkRows} />

<PropsTable
  caption="PaginationPrevious / PaginationNext / PaginationFirst / PaginationLast"
  rows={stepRows}
/>

<PropsTable caption="PaginationList / PaginationItem / PaginationEllipsis" rows={listRows} />

</Section>

<Section id="accessibility" title="Accessibility">

- A `navigation` landmark named with `aria-label`, containing a list of links or buttons. The list keeps its `list` role even without bullets, which Safari would otherwise drop.
- The current page's link carries `aria-current="page"` and `data-current`.
- Steps at an end get `aria-disabled="true"` and `data-disabled`, do nothing, and stay in the tab order as buttons.
- Ellipses are hidden from screen readers. Give icon-only steps text or an `aria-label`.
- Focus survives the moving range: a clicked page keeps focus as the window slides, and paging with the keyboard never loses focus. Key range entries by their value, not their index.
- **Enter** and **Space** activate a focused page or step. With `getHref`, modifier clicks open the link elsewhere without changing the page.

</Section>
