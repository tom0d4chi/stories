<template>
  <div>
    <StoriesList :friends />
  </div>
</template>

<script setup lang="ts">
import { useFriends } from "./composables/generateFriends.ts";

import StoriesList from './components/StoriesList.vue'

const { friends } = useFriends()
</script>

