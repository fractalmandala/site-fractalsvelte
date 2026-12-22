<script lang="ts">
  import { Separator } from "@fractaldesign/negentropy-ui/separator"
  import { Button } from "@fractaldesign/negentropy-ui/button"
</script>

<div class="w-full max-w-xs space-y-3">
  <Button class="w-full">Sign in with passkey</Button>
  <div class="flex items-center gap-3">
    <Separator decorative />
    <span class="text-xs text-faint">or</span>
    <Separator decorative />
  </div>
  <Button tone="outline" class="w-full">Email me a link</Button>
</div>
