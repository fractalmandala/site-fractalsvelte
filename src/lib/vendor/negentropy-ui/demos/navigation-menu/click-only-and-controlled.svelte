<script lang="ts">
  import {
    NavigationMenu,
    NavigationMenuList,
    NavigationMenuItem,
    NavigationMenuTrigger,
    NavigationMenuContent,
    NavigationMenuLink,
    NavigationMenuViewport,
  } from "@fractaldesign/negentropy-ui/navigation-menu"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let value = $state<string | null>(null)
</script>

<div class="flex min-h-64 w-full flex-col items-start gap-3">
  <div class="flex flex-wrap items-center gap-2">
    <Button tone="outline" onclick={() => (value = "components")}>Open Components</Button>
    <Button tone="ghost" onclick={() => (value = null)}>Close</Button>
  </div>
  <NavigationMenu bind:value={value} openOnHover={false} aria-label="Main">
    <NavigationMenuList>
      <NavigationMenuItem value="components">
        <NavigationMenuTrigger>Components</NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul class="grid w-56 gap-1">
            <li><NavigationMenuLink href="/negentropy-ui/menu">Menu</NavigationMenuLink></li>
            <li><NavigationMenuLink href="/negentropy-ui/tabs">Tabs</NavigationMenuLink></li>
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem value="guides">
        <NavigationMenuTrigger>Guides</NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul class="grid w-56 gap-1">
            <li><NavigationMenuLink href="/negentropy-ui/button">Button</NavigationMenuLink></li>
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
    </NavigationMenuList>
    <NavigationMenuViewport />
  </NavigationMenu>
  <p class="text-sm text-muted">Open item: {value ?? "none"}</p>
</div>
