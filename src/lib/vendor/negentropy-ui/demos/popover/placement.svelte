<script lang="ts">
  import {
    Popover,
    PopoverTrigger,
    PopoverContent,
    PopoverTitle,
    PopoverDescription,
    PopoverClose,
  } from "@fractaldesign/negentropy-ui/popover"

  const sides = ["top", "right", "bottom", "left"] as const
  const aligns = ["start", "center", "end"] as const

  let side = $state<(typeof sides)[number]>("bottom")
  let align = $state<(typeof aligns)[number]>("center")
</script>

<div class="flex flex-col items-center gap-4">
  <div class="flex flex-wrap items-center justify-center gap-2">
    {#each sides as value (value)}
      <button
        type="button"
        aria-pressed={side === value}
        onclick={() => (side = value)}
        class="rounded-md border px-2.5 py-1 text-xs font-medium transition-colors {side === value
          ? 'border-accent bg-accent-soft text-accent'
          : 'border-line text-muted hover:bg-elevated hover:text-fg'}"
      >
        {value}
      </button>
    {/each}
  </div>
  <div class="flex flex-wrap items-center justify-center gap-2">
    {#each aligns as value (value)}
      <button
        type="button"
        aria-pressed={align === value}
        onclick={() => (align = value)}
        class="rounded-md border px-2.5 py-1 text-xs font-medium transition-colors {align === value
          ? 'border-accent bg-accent-soft text-accent'
          : 'border-line text-muted hover:bg-elevated hover:text-fg'}"
      >
        {value}
      </button>
    {/each}
  </div>

  <Popover>
    <PopoverTrigger tone="solid">Open {side} / {align}</PopoverTrigger>
    <PopoverContent {side} {align} sideOffset={8}>
      <div class="flex flex-col gap-1">
        <PopoverTitle>Placement</PopoverTitle>
        <PopoverDescription>
          It flips to the other side when there isn't room, and stays collisionPadding from the viewport edges.
        </PopoverDescription>
      </div>
      <div class="flex justify-end"><PopoverClose>Close</PopoverClose></div>
    </PopoverContent>
  </Popover>
</div>
