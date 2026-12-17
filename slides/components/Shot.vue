<script setup lang="ts">
const props = defineProps<{ src: string }>()
const url = import.meta.env.BASE_URL + props.src.replace(/^\//, '')
</script>
<template>
  <img :src="url" />
</template>
