<script lang="ts">
  import { Input, InputGroup, InputClear } from "@fractaldesign/negentropy-ui/input"
  import { X } from "@lucide/svelte"
</script>

<div class="flex w-72 flex-col gap-1.5">
  <label for="group-website" class="text-sm font-medium text-fg">Website</label>
  <InputGroup>
    <span class="text-sm">https://</span>
    <Input id="group-website" defaultValue="hollisgrant.com" />
    <InputClear aria-label="Clear website">
      <X aria-hidden="true" />
    </InputClear>
  </InputGroup>
  <p class="text-sm text-muted">Shown on your public profile.</p>
</div>
