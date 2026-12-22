<script lang="ts">
  import { Tabs, TabsList, TabsTab, TabsPanel } from "@fractaldesign/negentropy-ui/tabs"
  import { User, Lock, Bell } from "@lucide/svelte"
</script>

<div class="w-full max-w-sm">
  <Tabs defaultValue="account">
    <TabsList variant="pills" aria-label="Settings">
      <TabsTab value="account"><User aria-hidden="true" /> Account</TabsTab>
      <TabsTab value="password"><Lock aria-hidden="true" /> Password</TabsTab>
      <TabsTab value="notifications"><Bell aria-hidden="true" /> Alerts</TabsTab>
    </TabsList>
    <TabsPanel value="account">Manage your profile.</TabsPanel>
    <TabsPanel value="password">Choose a new password.</TabsPanel>
    <TabsPanel value="notifications">Choose what you hear about.</TabsPanel>
  </Tabs>
</div>
