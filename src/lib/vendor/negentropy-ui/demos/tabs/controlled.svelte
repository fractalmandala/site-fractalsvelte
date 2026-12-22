<script lang="ts">
  import { Tabs, TabsList, TabsTab, TabsPanel } from "@fractaldesign/negentropy-ui/tabs"
  import { Button } from "@fractaldesign/negentropy-ui/button"

  let value = $state("account")
</script>

<div class="w-full max-w-sm space-y-3">
  <Button size="sm" tone="outline" onclick={() => (value = "password")}>Select Password</Button>
  <Tabs bind:value>
    <TabsList aria-label="Settings">
      <TabsTab value="account">Account</TabsTab>
      <TabsTab value="password">Password</TabsTab>
    </TabsList>
    <TabsPanel value="account">Account panel.</TabsPanel>
    <TabsPanel value="password">Password panel.</TabsPanel>
  </Tabs>
</div>
