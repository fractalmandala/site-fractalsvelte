<script lang="ts">
  import { ChevronDown } from "@lucide/svelte"
  import {
    NavigationMenu,
    NavigationMenuList,
    NavigationMenuItem,
    NavigationMenuTrigger,
    NavigationMenuContent,
    NavigationMenuLink,
    NavigationMenuViewport,
  } from "@fractaldesign/negentropy-ui/navigation-menu"

  const gettingStarted = [
    { title: "Button", href: "/negentropy-ui/button", description: "Actions and commands, in five tones." },
    { title: "Input", href: "/negentropy-ui/input", description: "Single-line text with a label and a message." },
    { title: "Label", href: "/negentropy-ui/label", description: "Names a control, and focuses it when pressed." },
    { title: "Field", href: "/negentropy-ui/field", description: "Label, control and message together." },
  ]

  const components = [
    { title: "Menu", href: "/negentropy-ui/menu", description: "Actions from a button or a right-click." },
    { title: "Menubar", href: "/negentropy-ui/menubar", description: "Application menus with one tab stop." },
    { title: "Dialog", href: "/negentropy-ui/dialog", description: "A decision that interrupts the page." },
    { title: "Tabs", href: "/negentropy-ui/tabs", description: "One panel at a time, picked from a list." },
    { title: "Select", href: "/negentropy-ui/select", description: "One value from a list of options." },
    { title: "Accordion", href: "/negentropy-ui/accordion", description: "Sections that open and close." },
  ]
</script>

<div class="flex min-h-64 w-full flex-col items-start gap-3">
  <NavigationMenu aria-label="Main">
    <NavigationMenuList>
      <NavigationMenuItem value="getting-started">
        <NavigationMenuTrigger>Getting started <ChevronDown aria-hidden="true" /></NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul class="grid w-[24rem] grid-cols-2 gap-1">
            {#each gettingStarted as page (page.title)}
              <li>
                <NavigationMenuLink href={page.href}>
                  <span>{page.title}</span>
                  <span data-slot="hint">{page.description}</span>
                </NavigationMenuLink>
              </li>
            {/each}
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem value="components">
        <NavigationMenuTrigger>Components <ChevronDown aria-hidden="true" /></NavigationMenuTrigger>
        <NavigationMenuContent>
          <ul class="grid w-[26rem] grid-cols-2 gap-1">
            {#each components as page (page.title)}
              <li>
                <NavigationMenuLink href={page.href}>
                  <span>{page.title}</span>
                  <span data-slot="hint">{page.description}</span>
                </NavigationMenuLink>
              </li>
            {/each}
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink href="/" current>Overview</NavigationMenuLink>
      </NavigationMenuItem>
    </NavigationMenuList>
    <NavigationMenuViewport sideOffset={8} />
  </NavigationMenu>
  <p class="text-sm text-muted">The viewport resizes and moves to follow whichever panel is open.</p>
</div>
