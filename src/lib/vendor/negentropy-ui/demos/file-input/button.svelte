<script lang="ts">
  import { FileInput, FileInputTrigger } from "@fractaldesign/negentropy-ui/file-input"
</script>

<FileInput name="resume">
  {#snippet children(state)}
    <FileInputTrigger tone="outline">Upload resume</FileInputTrigger>
    <span class="text-sm text-muted">{state.value[0]?.name ?? "No file chosen"}</span>
  {/snippet}
</FileInput>
