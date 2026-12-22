<script lang="ts">
  import { Input, InputGroup, InputClear } from "@fractaldesign/negentropy-ui/input"
  import { Search, X } from "@lucide/svelte"
</script>

<InputGroup class="w-72">
  <Search class="size-4 shrink-0" aria-hidden="true" />
  <Input type="search" aria-label="Search people" />
  <InputClear aria-label="Clear search">
    <X aria-hidden="true" />
  </InputClear>
</InputGroup>
