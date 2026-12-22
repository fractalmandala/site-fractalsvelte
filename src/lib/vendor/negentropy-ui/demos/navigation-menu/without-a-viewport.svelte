<script lang="ts">
  import { ArrowRight, ChevronDown, Circle, CircleCheck } from "@lucide/svelte"
  import {
    NavigationMenu,
    NavigationMenuList,
    NavigationMenuItem,
    NavigationMenuTrigger,
    NavigationMenuContent,
    NavigationMenuLink,
    NavigationMenuLinkIcon,
    NavigationMenuIndicator,
  } from "@fractaldesign/negentropy-ui/navigation-menu"
</script>

<div class="flex min-h-56 w-full flex-col items-start gap-3">
  <NavigationMenu aria-label="Main">
    <NavigationMenuList>
      <NavigationMenuItem value="status">
        <NavigationMenuTrigger>Status <ChevronDown aria-hidden="true" /></NavigationMenuTrigger>
        <NavigationMenuContent side="bottom" align="start" sideOffset={8}>
          <ul class="grid w-52 gap-1">
            <li>
              <NavigationMenuLink href="/negentropy-ui/progress">
                <NavigationMenuLinkIcon><Circle aria-hidden="true" /></NavigationMenuLinkIcon>
                Backlog
              </NavigationMenuLink>
            </li>
            <li>
              <NavigationMenuLink href="/negentropy-ui/checkbox">
                <NavigationMenuLinkIcon><CircleCheck aria-hidden="true" /></NavigationMenuLinkIcon>
                Done
              </NavigationMenuLink>
            </li>
            <li>
              <NavigationMenuLink href="/negentropy-ui/alert-dialog">
                <NavigationMenuLinkIcon mirror><ArrowRight aria-hidden="true" /></NavigationMenuLinkIcon>
                All issues
              </NavigationMenuLink>
            </li>
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink href="/" current>Overview</NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>
    <NavigationMenuIndicator />
  </NavigationMenu>
</div>
