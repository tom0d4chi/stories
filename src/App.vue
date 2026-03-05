<template>
  <div>
    <StoriesList v-model="storyList" :friends />

    <StoriesSlider v-model="storyList" />
  </div>
</template>

<script setup lang="ts">
import { ref, type Ref } from 'vue'
import type { Story } from './types/Story.ts'

import { useFriends } from "./composables/generateFriends.ts";

import StoriesList from './components/StoriesList.vue'
import StoriesSlider from "./components/StoriesSlider.vue";

const { friends } = useFriends()

const storyList: Ref<Story[]> = ref([])
</script>