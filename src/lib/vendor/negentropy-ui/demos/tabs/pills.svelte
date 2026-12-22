<script lang="ts">
  import { Tabs, TabsList, TabsTab, TabsPanel } from "@fractaldesign/negentropy-ui/tabs"
</script>

<div class="w-full max-w-sm">
  <Tabs defaultValue="day">
    <TabsList variant="pills" aria-label="Range">
      <TabsTab value="day">Day</TabsTab>
      <TabsTab value="week">Week</TabsTab>
      <TabsTab value="month">Month</TabsTab>
    </TabsList>
    <TabsPanel value="day">128 visitors today.</TabsPanel>
    <TabsPanel value="week">1,024 visitors this week.</TabsPanel>
    <TabsPanel value="month">4,892 visitors this month.</TabsPanel>
  </Tabs>
</div>
