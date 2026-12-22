<script lang="ts">
  import { Label } from "@fractaldesign/negentropy-ui/label"

  const choiceClass = "size-4 accent-accent"
</script>

<div class="flex w-full max-w-xs flex-col gap-2">
  <Label for="shipping-speed">Shipping speed</Label>
  <div id="shipping-speed" role="radiogroup" class="flex flex-col gap-2">
    <Label><input type="radio" name="speed" value="standard" checked class={choiceClass} /> Standard</Label>
    <Label><input type="radio" name="speed" value="express" class={choiceClass} /> Express</Label>
    <Label><input type="radio" name="speed" value="overnight" class={choiceClass} /> Overnight</Label>
  </div>
</div>
