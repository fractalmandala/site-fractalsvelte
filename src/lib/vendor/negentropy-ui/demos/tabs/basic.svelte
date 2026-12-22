<script lang="ts">
  import { Tabs, TabsList, TabsTab, TabsPanel } from "@fractaldesign/negentropy-ui/tabs"
</script>

<div class="w-full max-w-sm">
  <Tabs defaultValue="account">
    <TabsList aria-label="Settings">
      <TabsTab value="account">Account</TabsTab>
      <TabsTab value="password">Password</TabsTab>
    </TabsList>
    <TabsPanel value="account">Manage your profile.</TabsPanel>
    <TabsPanel value="password">Choose a new password.</TabsPanel>
  </Tabs>
</div>
