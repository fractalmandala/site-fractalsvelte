<script lang="ts">
  import { Tabs, TabsList, TabsTab, TabsPanel } from "@fractaldesign/negentropy-ui/tabs"

  let tab = $state("account")
</script>

<div class="w-full max-w-md space-y-3">
  <Tabs bind:value={tab}>
    <TabsList aria-label="Settings">
      <TabsTab value="account">Account</TabsTab>
      <TabsTab value="password">Password</TabsTab>
    </TabsList>
    <TabsPanel value="account">Manage your profile.</TabsPanel>
    <TabsPanel value="password">Choose a new password.</TabsPanel>
  </Tabs>
  <p class="text-sm text-muted">Selected: <span class="font-mono text-accent">{tab}</span></p>
</div>
