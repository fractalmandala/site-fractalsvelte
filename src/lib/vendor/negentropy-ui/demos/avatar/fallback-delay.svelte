<script lang="ts">
  import { Avatar, AvatarImage, AvatarFallback } from "@fractaldesign/negentropy-ui/avatar"

  const ada =
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="seagreen"/><text x="48" y="62" text-anchor="middle" font-family="sans-serif" font-size="36" fill="white">AL</text></svg>',
    )
  const missing = "data:image/png;base64,broken"
</script>

<Avatar>
  <AvatarImage src={ada} alt="Ada Lovelace" />
  <AvatarFallback delay={600}>AL</AvatarFallback>
</Avatar>
<Avatar>
  <AvatarImage src={missing} alt="Grace Hopper" />
  <AvatarFallback delay={600}>GH</AvatarFallback>
</Avatar>
