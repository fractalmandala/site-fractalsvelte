<script lang="ts">
  import {
    Pagination,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationList,
    PaginationNext,
    PaginationPrevious,
  } from "@fractaldesign/negentropy-ui/pagination"

  let page = $state(1)
  let pageSize = $state(20)
  const total = 95
</script>

<div class="w-full max-w-md space-y-3">
  <div class="flex flex-wrap items-center justify-between gap-3">
    <p class="text-sm text-muted">
      Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} of {total}
    </p>
    <label class="flex items-center gap-2 text-sm text-muted">
      Rows per page
      <select
        class="rounded-md border border-line bg-surface px-2 py-1 text-sm text-fg"
        value={pageSize}
        onchange={(event) => {
          pageSize = Number(event.currentTarget.value)
          page = 1
        }}
      >
        <option value={10}>10</option>
        <option value={20}>20</option>
        <option value={50}>50</option>
      </select>
    </label>
  </div>
  <Pagination bind:page aria-label="Pagination" {total} {pageSize}>
    <PaginationList>
      {#snippet children(state)}
        <PaginationItem>
          <PaginationPrevious>Previous</PaginationPrevious>
        </PaginationItem>
        {#each state.items as item (item)}
          <PaginationItem>
            {#if typeof item === "number"}
              <PaginationLink page={item} />
            {:else}
              <PaginationEllipsis />
            {/if}
          </PaginationItem>
        {/each}
        <PaginationItem>
          <PaginationNext>Next</PaginationNext>
        </PaginationItem>
      {/snippet}
    </PaginationList>
  </Pagination>
</div>
