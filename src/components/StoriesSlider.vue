<template>
  <template v-if="storyList && storyList.length" class="relative">
    <div class="absolute top-0 right-0 left-0 flex flex-row gap-1 h-1 w-dvw relative">
      <div v-for="(story, index) in storyList"
           :key="story.image"
           :ref="(el) => setProgressBarRef(el as HTMLElement, index)"
           class="relative rounded-full h-full bg-gray-400 grow opacity-50"
      >
        <div class="filling absolute top-0 left-0 h-full bg-gray-300" />
      </div>
    </div>

    <Transition @load="() => isStoryLoading = false" name="slide" v-for="(story, index) in storyList" v-show="index === activeStory">
      <img :src="story?.image">
    </Transition>
  </template>
</template>

<script setup lang="ts">
import { ref, watch, type Ref, nextTick } from 'vue'
import { gsap } from 'gsap'

import type { Story } from '../types/Story.ts'

const storyList = defineModel<Story[]>()

const isStoryLoading: Ref<Boolean> = ref(false)

const storyTimeout: Ref<ReturnType<typeof setTimeout> | null> = ref(null)

const activeStory: Ref<number> = ref(0)

const progressBars = ref<(HTMLElement | null)[]>([])

const setProgressBarRef = (el: HTMLElement | null, index: number) => {
  progressBars.value[index] = el
}
const fillProgressBar = async (progressBar: HTMLElement, duration: number) => {
  await nextTick()

  gsap.to(progressBar.querySelector('.filling'), {
    width: '100%',
    ease: 'linear',
    duration: duration
  })
}
const showStory = async (story: Story) => {
  await nextTick()

  if(activeStory.value >= storyList.value!.length) {
    storyList.value = []
    activeStory.value = 0
    return
  }

  await fillProgressBar(progressBars.value![activeStory.value]!, storyList.value![activeStory.value]!.duration)

  storyTimeout.value = setTimeout(() => {
    activeStory.value++

    showStory(storyList.value![activeStory.value]!)
  }, story.duration! * 1000)
}
watch(() => storyList.value, () => {
  if (storyTimeout.value) {
    clearTimeout(storyTimeout.value)
    storyTimeout.value = null
  }

  activeStory.value = 0
  progressBars.value = []

  if (storyList.value?.length){
    fillProgressBar(progressBars.value?.[0]!, storyList.value![0]!.duration)
    showStory(storyList.value![activeStory.value]!)

    return
  }
})
</script>

<style>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.5s ease;
}

.slide-leave-active{
  position: absolute;
}

.slide-enter-from{
  transform: translateX(100%);
}

.slide-leave-to {
  transform: translateX(-100%);
}
</style>