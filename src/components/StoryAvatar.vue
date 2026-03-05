<template>
  <div
      class="flex flex-col w-16 gap-1 items-center">
    <img
        :src="friend.avatar"
        :alt="`${friend.handle}'s profile picture`"
        class="size-16 rounded-full overflow-hidden border-2 border-black shrink-0"
    >
    <span class="w-16 text-xs truncate text-center ">{{ friend.handle.toLowerCase() }}</span>
  </div>
</template>

<script setup lang="ts">
import type { User } from "../types/User.ts";

defineProps<{
  friend: User
}>()
</script>