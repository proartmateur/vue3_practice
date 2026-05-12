<script setup lang="ts">


import {HellloWorldVariants, helloWorldVariants} from ".";
import { cn } from '@/lib/utils'
import {ref} from "vue";

interface Props {
  variant?: HellloWorldVariants['variant'],
  text?: string
}

const emit = defineEmits<{
  click: [value: number]
}>()

const props = withDefaults(defineProps<Props>(),{
  text: 'Hello World!'
})

const count = ref(0);

function handleClick(_event: unknown) {
  count.value++;
  emit('click', count.value);

}
</script>

<template>
  <div :class="cn(helloWorldVariants({variant}),'')">
    <h1>{{props.text}}</h1>
    <button class="bg-amber-950 px-6 py-1 text-white hover:bg-amber-900 cursor-pointer"
            @click="handleClick"> {{count}}
    </button>
  </div>
</template>

<style scoped>

</style>