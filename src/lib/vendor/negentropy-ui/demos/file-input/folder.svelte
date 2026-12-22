<script lang="ts">
  import {
    FileInput,
    FileInputTrigger,
    FileInputList,
    FileInputItem,
    FileInputItemRemove,
    relativePath,
  } from "@fractaldesign/negentropy-ui/file-input"
  import { File as FileIcon, FolderOpen, X } from "@lucide/svelte"
</script>

<FileInput directory name="project">
  <FileInputTrigger tone="outline">
    <FolderOpen aria-hidden="true" /> Choose a folder
  </FileInputTrigger>
  <FileInputList aria-label="Files">
    <FileInputItem>
      {#snippet children({ file })}
        <FileIcon aria-hidden="true" />
        <span>{relativePath(file)}</span>
        <FileInputItemRemove><X aria-hidden="true" /></FileInputItemRemove>
      {/snippet}
    </FileInputItem>
  </FileInputList>
</FileInput>
