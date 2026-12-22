<script lang="ts">
  import {
    FileInput,
    FileInputTrigger,
    FileInputDropzone,
  } from "@fractaldesign/negentropy-ui/file-input"
  import { Plus, Upload } from "@lucide/svelte"
</script>

<div class="flex w-full flex-wrap items-start justify-center gap-6">
  <FileInput disabled multiple class="max-w-60">
    <FileInputDropzone>
      <Upload aria-hidden="true" />
      <p class="font-medium">Disabled</p>
      <FileInputTrigger tone="outline" size="sm">Browse files</FileInputTrigger>
    </FileInputDropzone>
  </FileInput>
  <FileInput name="proof" required accept={["image/*", ".pdf"]} class="max-w-60">
    <FileInputDropzone>
      <Plus aria-hidden="true" />
      <p class="font-medium">Required</p>
      <FileInputTrigger size="sm">Choose a file</FileInputTrigger>
    </FileInputDropzone>
  </FileInput>
</div>
