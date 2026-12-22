<script lang="ts">
  import {
    FileInput,
    FileInputTrigger,
    FileInputDropzone,
    FileInputList,
    FileInputItem,
    FileInputItemRemove,
    formatFileSize,
    type FileRejection,
  } from "@fractaldesign/negentropy-ui/file-input"
  import { File as FileIcon, Upload, X } from "@lucide/svelte"

  let rejected = $state<FileRejection[]>([])
</script>

<div class="w-full max-w-80 space-y-3">
  <FileInput
    multiple
    accept={["image/*", ".pdf"]}
    maxFiles={3}
    maxSize={5_000_000}
    onReject={(next) => (rejected = next)}
  >
    <FileInputDropzone>
      <Upload aria-hidden="true" />
      <p class="font-medium">Images or PDF, up to 3 files</p>
      <p data-slot="hint" class="text-xs text-muted">5 MB each at most.</p>
      <FileInputTrigger size="sm">Browse files</FileInputTrigger>
    </FileInputDropzone>
    <FileInputList aria-label="Files">
      <FileInputItem>
        {#snippet children({ file })}
          <FileIcon aria-hidden="true" />
          <span>{file.name}</span>
          <span data-slot="hint">{formatFileSize(file.size)}</span>
          <FileInputItemRemove><X aria-hidden="true" /></FileInputItemRemove>
        {/snippet}
      </FileInputItem>
    </FileInputList>
  </FileInput>
  {#if rejected.length}
    <ul class="space-y-1 text-sm text-danger">
      {#each rejected as { file, reasons } (file.name)}
        <li><span class="font-mono">{file.name}</span>: {reasons.join(", ")}</li>
      {/each}
    </ul>
  {:else}
    <p class="text-sm text-muted">Nothing rejected yet.</p>
  {/if}
</div>
