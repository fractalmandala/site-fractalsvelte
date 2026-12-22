<script lang="ts">
  import { Input } from "@fractaldesign/negentropy-ui/input"
</script>

<div class="flex w-40 flex-col gap-1.5">
  <label for="filter-code" class="text-sm font-medium text-fg">Code</label>
  <Input
    id="filter-code"
    inputmode="numeric"
    maxlength={6}
    onValueChange={(value, details) => {
      if (!/^\d*$/.test(value)) details.cancel()
    }}
  />
  <p class="text-sm text-muted">Digits only, six at most.</p>
</div>
