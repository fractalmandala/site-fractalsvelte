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
  import { FileImage, X } from "@lucide/svelte"

  const seedSvg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" rx="16" fill="seagreen"/><circle cx="48" cy="48" r="20" fill="white"/></svg>'
  const seedImage = new File([seedSvg], "avatar.svg", { type: "image/svg+xml" })

  const preview = (file: File) => (img: HTMLImageElement) => {
    const url = URL.createObjectURL(file)
    img.src = url
    return () => URL.revokeObjectURL(url)
  }
</script>

<FileInput multiple accept="image/*" defaultValue={[seedImage]}>
  <FileInputDropzone>
    <FileImage aria-hidden="true" />
    <p class="font-medium">Drop images here</p>
    <FileInputTrigger tone="outline" size="sm">Browse images</FileInputTrigger>
  </FileInputDropzone>
  <FileInputList aria-label="Images">
    <FileInputItem>
      {#snippet children({ file })}
        <img {@attach preview(file)} alt="" class="size-8 shrink-0 rounded-sm object-cover" />
        <span>{file.name}</span>
        <span data-slot="hint">{formatFileSize(file.size)}</span>
        <FileInputItemRemove><X aria-hidden="true" /></FileInputItemRemove>
      {/snippet}
    </FileInputItem>
  </FileInputList>
</FileInput>
