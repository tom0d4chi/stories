<template>
  <div class="flex gap-3 p-3 w-dvw overflow-x-auto scrollbar-hide">
    <AddStoryButton />

    <template v-for="friend in friends">
      <StoryAvatar v-if="friend.story" :friend />
    </template>
  </div>
</template>

<script setup lang="ts">
import type { User } from "../types/User"

import AddStoryButton from "./AddStoryButton.vue"
import StoryAvatar from "./StoryAvatar.vue"

defineProps<{
  friends: User[]
}>()
</script>