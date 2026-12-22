<script lang="ts">
  import {
    FileInput,
    FileInputTrigger,
    FileInputDropzone,
    FileInputList,
    FileInputItem,
    FileInputItemRemove,
    formatFileSize,
  } from "@fractaldesign/negentropy-ui/file-input"
  import { File as FileIcon, Upload, X } from "@lucide/svelte"
</script>

<FileInput multiple>
  <div class="flex w-full items-center justify-between gap-3">
    <p class="text-sm text-muted">Drop files anywhere on the page.</p>
    <FileInputTrigger size="sm" tone="outline">Upload files</FileInputTrigger>
  </div>
  <FileInputDropzone target="document" variant="overlay">
    <div class="flex items-center gap-2 rounded-lg border border-line bg-elevated px-4 py-3 font-medium shadow-lg">
      <Upload aria-hidden="true" />
      Drop to attach
    </div>
  </FileInputDropzone>
  <FileInputList aria-label="Attachments">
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
