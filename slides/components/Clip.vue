<script setup lang="ts">
// Looping muted clip cut from the rrweb walkthrough video. Plays only while its slide is shown.
import { ref, watch, onMounted } from 'vue'
import { useIsSlideActive } from '@slidev/client'
const props = defineProps<{ src: string; caption?: string }>()
const url = import.meta.env.BASE_URL + props.src.replace(/^\//, '')
const v = ref<HTMLVideoElement | null>(null)
const active = useIsSlideActive()
const sync = () => { if (!v.value) return; if (active.value) v.value.play().catch(() => {}); else { v.value.pause(); v.value.currentTime = 0 } }
watch(active, sync); onMounted(sync)
</script>
<template>
  <figure class="clip">
    <video ref="v" :src="url" muted loop playsinline preload="metadata" />
    <figcaption v-if="caption">{{ caption }}</figcaption>
  </figure>
</template>
<style scoped>
.clip{margin:0}
video{width:100%;display:block;border-radius:10px;border:1px solid #D3DDE7;box-shadow:0 10px 30px rgba(48,23,110,.18);background:#1A2026}
figcaption{font-size:.72rem;color:#5a6672;margin-top:6px}
</style>
