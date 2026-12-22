<script lang="ts">
  import {
    Pagination,
    PaginationItem,
    PaginationLink,
    PaginationList,
  } from "@fractaldesign/negentropy-ui/pagination"
</script>

<div class="space-y-3">
  <Pagination aria-label="Soft pagination" pageCount={5} defaultPage={3}>
    <PaginationList>
      {#each [1, 2, 3, 4, 5] as p (p)}
        <PaginationItem><PaginationLink page={p} /></PaginationItem>
      {/each}
    </PaginationList>
  </Pagination>
  <Pagination aria-label="Solid pagination" pageCount={5} defaultPage={3}>
    <PaginationList>
      {#each [1, 2, 3, 4, 5] as p (p)}
        <PaginationItem><PaginationLink page={p} variant="solid" /></PaginationItem>
      {/each}
    </PaginationList>
  </Pagination>
  <Pagination aria-label="Outline pagination" pageCount={5} defaultPage={3}>
    <PaginationList>
      {#each [1, 2, 3, 4, 5] as p (p)}
        <PaginationItem><PaginationLink page={p} variant="outline" /></PaginationItem>
      {/each}
    </PaginationList>
  </Pagination>
</div>
