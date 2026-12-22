<script lang="ts">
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
</script>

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
</Pagination>
