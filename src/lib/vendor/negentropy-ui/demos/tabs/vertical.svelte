<script lang="ts">
  import { Tabs, TabsList, TabsTab, TabsPanel } from "@fractaldesign/negentropy-ui/tabs"
</script>

<div class="w-full max-w-md">
  <Tabs defaultValue="general" orientation="vertical">
    <TabsList aria-label="Preferences">
      <TabsTab value="general">General</TabsTab>
      <TabsTab value="security">Security</TabsTab>
    </TabsList>
    <div class="min-w-0 flex-1">
      <TabsPanel value="general">Language, time zone and start page.</TabsPanel>
      <TabsPanel value="security">Passkeys, sessions and recovery codes.</TabsPanel>
    </div>
  </Tabs>
</div>
