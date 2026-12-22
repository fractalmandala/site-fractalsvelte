<script lang="ts">
  import { Users } from "@lucide/svelte"
  import {
    TriggerMenu,
    TriggerMenuInput,
    TriggerMenuContent,
    TriggerMenuList,
    TriggerMenuItem,
    TriggerMenuItemIcon,
    TriggerMenuGroup,
    TriggerMenuGroupLabel,
    TriggerMenuSeparator,
    TriggerMenuEmpty,
    TriggerMenuStatus,
  } from "@fractaldesign/negentropy-ui/trigger-menu"

  const people = [
    { value: "hollis", label: "Hollis Grant" },
    { value: "ines", label: "Inès Moreau" },
    { value: "kofi", label: "Kofi Mensah" },
    { value: "tomasz", label: "Tomasz Wójcik", disabled: true },
  ]

  let chosen = $state("none")
</script>

<div class="flex min-h-64 w-full flex-col items-start gap-3">
  <TriggerMenu
    triggers={[{
      char: "@",
      spaces: 2,
      maxLength: 30,
      filter: "startsWith",
      insert: (item) => "@" + item.label.split(" ")[0] + " ",
    }]}
    onSelect={(value) => {
      chosen = value
    }}
  >
    <label class="flex w-full max-w-md flex-col gap-1.5 text-sm font-medium text-fg">
      Message
      <TriggerMenuInput />
    </label>
    <div class="sr-only"><TriggerMenuStatus /></div>
    <TriggerMenuContent>
      <TriggerMenuEmpty>No one found</TriggerMenuEmpty>
      <TriggerMenuList>
        <TriggerMenuGroup>
          <TriggerMenuGroupLabel>People</TriggerMenuGroupLabel>
          {#each people as person (person.value)}
            <TriggerMenuItem value={person.value} label={person.label} disabled={person.disabled}>
              {person.label}
              <span class="ml-auto text-xs text-faint">
                {person.disabled ? "Deactivated" : "@" + person.value}
              </span>
            </TriggerMenuItem>
          {/each}
        </TriggerMenuGroup>
        <TriggerMenuSeparator />
        <TriggerMenuItem
          value="here"
          label="here"
          keywords={["everyone", "channel"]}
          onSelect={(value, details) => details.insert("@here ")}
        >
          <TriggerMenuItemIcon><Users aria-hidden="true" /></TriggerMenuItemIcon>
          Notify everyone here
        </TriggerMenuItem>
      </TriggerMenuList>
    </TriggerMenuContent>
  </TriggerMenu>
  <p class="text-sm text-muted">Inserted {chosen}</p>
</div>
