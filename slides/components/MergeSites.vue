<script setup lang="ts">
// D3 animation: six separate sites become sections of one site. Driven by the click count.
// 0 scattered sites, 1 one shared shell, 2 content moves in, 3 old URLs redirect.
import { ref, watch, onMounted } from 'vue'
import { select } from 'd3-selection'
import 'd3-transition'
import { easeCubicInOut } from 'd3-ease'

const props = defineProps<{ step: number }>()
const root = ref<SVGSVGElement | null>(null)
const caption = ref('')

const CAPTIONS = [
  'Six sites: six headers, six searches, six themes.',
  'One shell: one header, one search, one theme.',
  'Each site becomes a section. Content stays in its own repo.',
  'Old URLs redirect to the new paths.',
]
const sites = [
  { id: 'main', name: 'valkey.io', note: 'blog, download, community', stroke: '#6983FF', x: 20, y: 40, path: '/', slot: [0, 0] },
  { id: 'doc', name: 'valkey-doc', note: 'commands and topics', stroke: '#E0A2AF', x: 250, y: 70, path: '/commands/ /topics/', slot: [1, 0] },
  { id: 'glide', name: 'glide.valkey.io', note: 'client docs', stroke: '#BCB5E7', x: 40, y: 175, path: '/glide/', slot: [0, 1] },
  { id: 'admin', name: 'valkey-admin.valkey.io', note: 'admin UI docs', stroke: '#30176E', x: 270, y: 205, path: '/valkey-admin/', slot: [1, 1] },
  { id: 'spring', name: 'spring.valkey.io', note: 'Spring Data docs', stroke: '#642637', x: 20, y: 305, path: '/spring/', slot: [0, 2] },
  { id: 'planet', name: 'planet.valkey.io', note: 'community feed', stroke: '#6983FF', x: 250, y: 335, path: '/planet/', slot: [1, 2] },
]
const CW = 190, CH = 62, SW = 190, SH = 78
const slotXY = (s: number[]) => [585 + s[0] * 200, 100 + s[1] * 100]
let ready = false

function build() {
  const svg = select(root.value!)
  svg.selectAll('*').remove()
  const defs = svg.append('defs')
  defs.append('marker').attr('id', 'arr').attr('viewBox', '0 0 10 10').attr('refX', 8).attr('refY', 5)
    .attr('markerWidth', 7).attr('markerHeight', 7).attr('orient', 'auto')
    .append('path').attr('d', 'M0 0L10 5L0 10z').attr('fill', '#6983FF')

  // the unified site frame
  const frame = svg.append('g').attr('class', 'frame').attr('opacity', 0)
  frame.append('rect').attr('x', 570).attr('y', 20).attr('width', 410).attr('height', 390).attr('rx', 14).attr('fill', '#fff').attr('stroke', '#30176E').attr('stroke-width', 2)
  frame.append('rect').attr('x', 570).attr('y', 20).attr('width', 410).attr('height', 44).attr('rx', 14).attr('fill', '#30176E')
  frame.append('text').attr('x', 590).attr('y', 48).attr('fill', '#fff').attr('font-weight', 700).attr('font-size', 17).text('Valkey')
  frame.append('rect').attr('x', 730).attr('y', 32).attr('width', 150).attr('height', 22).attr('rx', 11).attr('fill', 'none').attr('stroke', '#BCB5E7')
  frame.append('text').attr('x', 745).attr('y', 48).attr('fill', '#BCB5E7').attr('font-size', 12).text('Search   Ctrl K')
  frame.append('circle').attr('cx', 910).attr('cy', 43).attr('r', 9).attr('fill', 'none').attr('stroke', '#BCB5E7')
  frame.append('text').attr('x', 893).attr('y', 82).attr('font-size', 11).attr('fill', '#6983FF').text('valkey.io')

  // old sites: ghost outlines (shown at step 3) and arrows
  const ghosts = svg.append('g').attr('class', 'ghosts').attr('opacity', 0)
  sites.forEach((s) => {
    const [tx, ty] = slotXY(s.slot)
    ghosts.append('rect').attr('x', s.x).attr('y', s.y).attr('width', CW).attr('height', CH).attr('rx', 10)
      .attr('fill', 'none').attr('stroke', '#9aa5b1').attr('stroke-dasharray', '5 4')
    ghosts.append('text').attr('x', s.x + 10).attr('y', s.y + 36).attr('font-size', 12).attr('fill', '#9aa5b1').text(s.name + ' (old)')
    ghosts.append('path').attr('class', 'rd').attr('d', `M${s.x + CW} ${s.y + CH / 2} C ${s.x + CW + 80} ${s.y + CH / 2}, ${548 - 60} ${ty + SH / 2}, 562 ${ty + SH / 2}`)
      .attr('fill', 'none').attr('stroke', '#6983FF').attr('stroke-width', 2).attr('marker-end', 'url(#arr)')
  })

  // site cards
  const cards = svg.selectAll('g.site').data(sites).join('g').attr('class', 'site').attr('transform', (d) => `translate(${d.x},${d.y})`)
  cards.append('rect').attr('class', 'bg').attr('width', CW).attr('height', CH).attr('rx', 10).attr('fill', '#fff').attr('stroke', (d) => d.stroke).attr('stroke-width', 2.5)
  cards.append('rect').attr('class', 'bar').attr('width', CW).attr('height', 14).attr('rx', 6).attr('fill', (d) => d.stroke)
  cards.append('text').attr('class', 'name').attr('x', 12).attr('y', 36).attr('font-weight', 700).attr('font-size', 14).attr('fill', '#1A2026').text((d) => d.name)
  cards.append('text').attr('class', 'note').attr('x', 12).attr('y', 54).attr('font-size', 11.5).attr('fill', '#5a6672').text((d) => d.note)
  cards.append('text').attr('class', 'path').attr('x', 12).attr('y', 66).attr('font-size', 12).attr('font-family', 'VK Cascadia, monospace').attr('fill', '#30176E').attr('opacity', 0).text((d) => d.path)

  svg.append('text').attr('class', 'tag').attr('x', 20).attr('y', 22).attr('font-size', 12).attr('fill', '#9aa5b1').text('today')
  ready = true
}

function apply(step: number, animate: boolean) {
  if (!ready) return
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const dur = animate && !reduce ? 900 : 0
  const svg = select(root.value!)
  caption.value = CAPTIONS[Math.min(step, 3)]
  const t = (sel: any, ms = dur) => sel.transition().duration(ms).ease(easeCubicInOut)
  t(svg.select('.frame')).attr('opacity', step >= 1 ? 1 : 0)
  svg.select('.tag').text(step >= 1 ? 'one site' : 'today')
  const cards = svg.selectAll<SVGGElement, (typeof sites)[number]>('g.site')
  // step 1: the old header bars disappear, step 2: cards move into their slots
  t(cards.select('.bar')).attr('opacity', step >= 1 ? 0 : 1)
  const moved = step >= 2
  t(cards).attr('transform', (d) => { const [x, y] = moved ? slotXY(d.slot) : [d.x, d.y]; return `translate(${x},${y})` })
  t(cards.select('.bg')).attr('width', moved ? SW : CW).attr('height', moved ? SH : CH)
    .attr('stroke', (d: any) => (moved ? '#6983FF' : d.stroke)).attr('fill', moved ? '#eef1ff' : '#fff')
  t(cards.select('.path')).attr('opacity', moved ? 1 : 0).attr('y', moved ? 70 : 66)
  t(cards.select('.name')).attr('y', moved ? 30 : 36)
  t(cards.select('.note')).attr('y', moved ? 50 : 54)
  const gh = svg.select('.ghosts')
  t(gh).attr('opacity', step >= 3 ? 1 : 0)
  const lines = gh.selectAll<SVGPathElement, unknown>('path.rd')
  lines.each(function () {
    const len = this.getTotalLength()
    select(this).attr('stroke-dasharray', len).attr('stroke-dashoffset', step >= 3 ? (animate && !reduce ? len : 0) : len)
      .transition().delay(step >= 3 ? 400 : 0).duration(step >= 3 ? dur : 0).attr('stroke-dashoffset', step >= 3 ? 0 : len)
  })
}

onMounted(() => { build(); apply(props.step, false) })
watch(() => props.step, (s, o) => apply(s, Math.abs(s - (o ?? 0)) <= 1))
</script>
<template>
  <div class="merge">
    <svg ref="root" viewBox="0 0 1000 430" role="img" aria-label="Six Valkey sites merge into one site" />
    <p class="cap">{{ caption }}</p>
  </div>
</template>
<style scoped>
.merge{width:100%}
svg{width:100%;height:auto;display:block;font-family:'VK Inter',sans-serif}
.cap{margin:6px 0 0;font:700 1.05rem 'VK Play',sans-serif;color:#30176E}
</style>
