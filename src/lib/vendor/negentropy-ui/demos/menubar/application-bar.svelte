<script lang="ts">
  import { Check, ChevronRight } from "@lucide/svelte"
  import { Menubar } from "@fractaldesign/negentropy-ui/menubar"
  import {
    Menu,
    MenuTrigger,
    MenuContent,
    MenuItem,
    MenuSeparator,
    MenuSub,
    MenuSubTrigger,
    MenuSubContent,
    MenuCheckboxItem,
    MenuItemIndicator,
    MenuRadioGroup,
    MenuRadioItem,
    MenuGroupLabel,
  } from "@fractaldesign/negentropy-ui/menu"

  let chosen = $state("none")
  let ruler = $state(false)
  let appearance = $state<string | null>("System")
</script>

<div class="flex min-h-64 w-full flex-col items-start gap-3">
  <Menubar aria-label="Application">
    <Menu onAction={(value) => (chosen = value)}>
      <MenuTrigger>File</MenuTrigger>
      <MenuContent>
        <MenuItem value="new" shortcut="mod+n">New document</MenuItem>
        <MenuItem value="open" shortcut="mod+o">Open…</MenuItem>
        <MenuSub>
          <MenuSubTrigger>Open recent <ChevronRight aria-hidden="true" /></MenuSubTrigger>
          <MenuSubContent>
            <MenuItem value="roadmap">Q3 roadmap</MenuItem>
            <MenuItem value="checklist">Launch checklist</MenuItem>
          </MenuSubContent>
        </MenuSub>
        <MenuSeparator />
        <MenuItem value="print" shortcut="mod+p">Print…</MenuItem>
      </MenuContent>
    </Menu>

    <Menu onAction={(value) => (chosen = value)}>
      <MenuTrigger>Edit</MenuTrigger>
      <MenuContent>
        <MenuItem value="undo" shortcut="mod+z" disabled>Undo</MenuItem>
        <MenuItem value="redo" shortcut="mod+shift+z">Redo</MenuItem>
        <MenuSeparator />
        <MenuItem value="cut" shortcut="mod+x">Cut</MenuItem>
        <MenuItem value="copy" shortcut="mod+c">Copy</MenuItem>
        <MenuItem value="paste" shortcut="mod+v">Paste</MenuItem>
      </MenuContent>
    </Menu>

    <Menu>
      <MenuTrigger>View</MenuTrigger>
      <MenuContent>
        <MenuCheckboxItem value="ruler" bind:checked={ruler}>
          <MenuItemIndicator keepMounted><Check aria-hidden="true" /></MenuItemIndicator>
          Show ruler
        </MenuCheckboxItem>
        <MenuCheckboxItem value="word-count" defaultChecked>
          <MenuItemIndicator keepMounted><Check aria-hidden="true" /></MenuItemIndicator>
          Show word count
        </MenuCheckboxItem>
        <MenuSeparator />
        <MenuRadioGroup name="appearance" bind:value={appearance}>
          <MenuGroupLabel>Appearance</MenuGroupLabel>
          {#each ["Light", "Dark", "System"] as option (option)}
            <MenuRadioItem value={option}>
              <MenuItemIndicator />
              {option}
            </MenuRadioItem>
          {/each}
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  </Menubar>
  <p class="text-sm text-muted">
    Chose {chosen} · ruler {ruler ? "on" : "off"} · {appearance}
  </p>
</div>
