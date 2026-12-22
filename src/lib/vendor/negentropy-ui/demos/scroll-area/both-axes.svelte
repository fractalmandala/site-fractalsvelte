<script lang="ts">
  import {
    ScrollArea,
    ScrollAreaViewport,
    ScrollAreaContent,
    ScrollAreaScrollbar,
    ScrollAreaThumb,
    ScrollAreaCorner,
  } from "@fractaldesign/negentropy-ui/scroll-area"

  const releases = [
    { version: "v1.12.0", date: "Oct 28, 2026", status: "Latest", downloads: "18,204", size: "4.3 MB", node: "20+" },
    { version: "v1.11.2", date: "Oct 14, 2026", status: "Stable", downloads: "26,931", size: "4.2 MB", node: "20+" },
    { version: "v1.11.1", date: "Oct 2, 2026", status: "Stable", downloads: "9,412", size: "4.2 MB", node: "20+" },
    { version: "v1.11.0", date: "Sep 23, 2026", status: "Stable", downloads: "31,077", size: "4.2 MB", node: "20+" },
    { version: "v1.10.3", date: "Sep 9, 2026", status: "Stable", downloads: "12,640", size: "4.1 MB", node: "18+" },
    { version: "v1.10.2", date: "Aug 27, 2026", status: "Stable", downloads: "8,315", size: "4.1 MB", node: "18+" },
    { version: "v1.10.1", date: "Aug 18, 2026", status: "Stable", downloads: "5,902", size: "4.1 MB", node: "18+" },
    { version: "v1.10.0", date: "Aug 5, 2026", status: "Stable", downloads: "22,486", size: "4.0 MB", node: "18+" },
  ]
</script>

<ScrollArea type="auto" class="h-64 w-full max-w-lg">
  <ScrollAreaViewport role="region" aria-label="Releases">
    <ScrollAreaContent class="p-0">
      <table class="w-max text-xs">
        <thead>
          <tr class="text-left text-faint">
            <th class="px-3 py-2 font-medium">Version</th>
            <th class="px-3 py-2 font-medium">Released</th>
            <th class="px-3 py-2 font-medium">Status</th>
            <th class="px-3 py-2 font-medium">Downloads</th>
            <th class="px-3 py-2 font-medium">Size</th>
            <th class="px-3 py-2 font-medium">Node</th>
          </tr>
        </thead>
        <tbody>
          {#each releases as release (release.version)}
            <tr class="border-t border-line">
              <th scope="row" class="px-3 py-2 text-left font-mono font-normal text-fg">{release.version}</th>
              <td class="px-3 py-2 text-muted">{release.date}</td>
              <td class="px-3 py-2 text-muted">{release.status}</td>
              <td class="px-3 py-2 text-muted">{release.downloads}</td>
              <td class="px-3 py-2 text-muted">{release.size}</td>
              <td class="px-3 py-2 text-muted">{release.node}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </ScrollAreaContent>
  </ScrollAreaViewport>
  <ScrollAreaScrollbar><ScrollAreaThumb /></ScrollAreaScrollbar>
  <ScrollAreaScrollbar orientation="horizontal"><ScrollAreaThumb /></ScrollAreaScrollbar>
  <ScrollAreaCorner />
</ScrollArea>
