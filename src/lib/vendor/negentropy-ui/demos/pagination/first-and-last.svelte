<script lang="ts">
  import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Ellipsis } from "@lucide/svelte"
  import {
    Pagination,
    PaginationEllipsis,
    PaginationFirst,
    PaginationItem,
    PaginationLast,
    PaginationLink,
    PaginationList,
    PaginationNext,
    PaginationPrevious,
  } from "@fractaldesign/negentropy-ui/pagination"
</script>

<Pagination aria-label="Pagination" pageCount={20} defaultPage={10} siblings={2}>
  <PaginationList>
    {#snippet children(state)}
      <PaginationItem>
        <PaginationFirst aria-label="First page"><ChevronsLeft aria-hidden="true" /></PaginationFirst>
      </PaginationItem>
      <PaginationItem>
        <PaginationPrevious aria-label="Previous page"><ChevronLeft aria-hidden="true" /></PaginationPrevious>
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
        <PaginationNext aria-label="Next page"><ChevronRight aria-hidden="true" /></PaginationNext>
      </PaginationItem>
      <PaginationItem>
        <PaginationLast aria-label="Last page"><ChevronsRight aria-hidden="true" /></PaginationLast>
      </PaginationItem>
    {/snippet}
  </PaginationList>
</Pagination>
