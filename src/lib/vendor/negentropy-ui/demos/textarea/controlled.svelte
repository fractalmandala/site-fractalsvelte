<script lang="ts">
  import { Textarea } from "@fractaldesign/negentropy-ui/textarea"

  let bio = $state("Product designer in Lisbon. I write about type and interfaces.")
</script>

<div class="flex w-80 flex-col gap-1.5">
  <label for="controlled-bio" class="text-sm font-medium text-fg">Bio</label>
  <Textarea id="controlled-bio" bind:value={bio} maxlength={160} rows={3} />
  <p class="text-sm text-muted tabular-nums">{bio.length} / 160 characters</p>
</div>
