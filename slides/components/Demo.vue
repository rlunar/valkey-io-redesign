<script setup lang="ts">
// "Open in mockup" links for the page a slide demonstrates.
// The deck ships at /presentation/ on the same host as the mockup, so paths stay
// root-relative. For `slidev dev`, set VITE_MOCKUP_URL (e.g. http://127.0.0.1:4321).
const props = defineProps<{ to: string | string[] }>()
const base = (import.meta.env.VITE_MOCKUP_URL ?? '').replace(/\/$/, '')
const links = (Array.isArray(props.to) ? props.to : [props.to]).map((p) => ({ path: p, href: base + p }))
</script>
<template>
  <nav class="demo" aria-label="Pages in the mockup">
    <span class="demo-label">Open in mockup</span>
    <a v-for="l in links" :key="l.path" :href="l.href" target="_blank" rel="noopener">{{ l.path }} ↗</a>
  </nav>
</template>
<style scoped>
.demo{position:absolute;left:48px;right:48px;bottom:12px;display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:.68rem}
.demo-label{font:700 .62rem 'VK Inter',sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#6983FF;margin-right:2px}
.demo a{font-family:'VK Cascadia',monospace;color:#30176E;background:#eef1ff;border:1px solid #6983FF;border-radius:99px;padding:1px 8px;text-decoration:none}
.demo a:hover,.demo a:focus-visible{background:#6983FF;color:#fff}
.dark-slide .demo-label{color:#BCB5E7}
.dark-slide .demo a{background:rgba(188,181,231,.2);color:#F7FBFE;border-color:#BCB5E7}
</style>
