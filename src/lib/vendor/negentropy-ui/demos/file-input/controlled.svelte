<script lang="ts">
  import {
    FileInput,
    FileInputList,
    FileInputItem,
    FileInputItemRemove,
    createFileInputController,
    formatFileSize,
  } from "@fractaldesign/negentropy-ui/file-input"
  import { Button } from "@fractaldesign/negentropy-ui/button"
  import { File as FileIcon, Trash2, X } from "@lucide/svelte"

  const attachments = createFileInputController()
  let files = $state<File[]>([])
</script>

<div class="w-full max-w-80 space-y-3">
  <div class="flex flex-wrap gap-2">
    <Button size="sm" tone="outline" onclick={() => attachments.open()}>Choose files</Button>
    <Button size="sm" tone="ghost" onclick={() => attachments.clear()}>
      <Trash2 aria-hidden="true" /> Clear
    </Button>
  </div>
  <FileInput multiple controller={attachments} bind:value={files}>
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
  <p class="text-sm text-muted">
    <span class="font-mono text-fg">{files.length}</span> files held
  </p>
</div>
