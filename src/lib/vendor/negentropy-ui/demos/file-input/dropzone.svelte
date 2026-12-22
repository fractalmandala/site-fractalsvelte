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

<FileInput name="attachments" multiple>
  <FileInputDropzone>
    <Upload aria-hidden="true" />
    <p class="font-medium">Drag and drop files here</p>
    <p data-slot="hint" class="text-xs text-muted">Or paste them from your clipboard.</p>
    <FileInputTrigger>Browse files</FileInputTrigger>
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
