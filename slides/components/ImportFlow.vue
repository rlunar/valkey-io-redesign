<script setup lang="ts">
// D3 animation: content stays in its home repo and flows into one build. Loops while mounted.
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { select } from 'd3-selection'
import 'd3-transition'
import { easeLinear } from 'd3-ease'

const root = ref<SVGSVGElement | null>(null)
let alive = true
const repos = [
  { name: 'valkey-doc', note: '85 topics, 498 commands', done: true },
  { name: 'valkey-io.github.io', note: 'blog, releases, clients, events', done: true },
  { name: 'planet feed', note: 'community posts', done: true },
  { name: 'valkey-glide-docs', note: 'GLIDE docs', done: false },
  { name: 'spring-data-valkey', note: 'Spring docs', done: false },
  { name: 'valkey-admin', note: 'Admin docs', done: false },
]
const outs = ['/commands/', '/topics/', '/blog/', '/clients/', '/glide/', '/spring/', '/valkey-admin/', '/planet/']
const RY = (i: number) => 40 + i * 62

onMounted(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const svg = select(root.value!)
  // repos
  const g = svg.selectAll('g.repo').data(repos).join('g').attr('transform', (_, i) => `translate(10,${RY(i)})`)
  g.append('rect').attr('width', 250).attr('height', 48).attr('rx', 9).attr('fill', '#fff').attr('stroke', (d) => (d.done ? '#6983FF' : '#9aa5b1'))
    .attr('stroke-width', 2).attr('stroke-dasharray', (d) => (d.done ? null : '5 4'))
  g.append('text').attr('x', 12).attr('y', 21).attr('font-weight', 700).attr('font-size', 14).attr('fill', '#1A2026').text((d) => d.name)
  g.append('text').attr('x', 12).attr('y', 39).attr('font-size', 11.5).attr('fill', '#5a6672').text((d) => d.note + (d.done ? '' : ' (next)'))
  // build box
  svg.append('rect').attr('x', 390).attr('y', 120).attr('width', 200).attr('height', 150).attr('rx', 14).attr('fill', '#30176E')
  svg.append('text').attr('x', 490).attr('y', 178).attr('text-anchor', 'middle').attr('fill', '#fff').attr('font-weight', 700).attr('font-size', 18).text('pnpm build')
  svg.append('text').attr('x', 490).attr('y', 202).attr('text-anchor', 'middle').attr('fill', '#BCB5E7').attr('font-size', 13).text('Astro + Starlight')
  svg.append('text').attr('x', 490).attr('y', 224).attr('text-anchor', 'middle').attr('fill', '#BCB5E7').attr('font-size', 12).text('imports, checks, search index')
  // output site
  svg.append('rect').attr('x', 730).attr('y', 20).attr('width', 260).attr('height', 390).attr('rx', 14).attr('fill', '#fff').attr('stroke', '#30176E').attr('stroke-width', 2)
  svg.append('text').attr('x', 750).attr('y', 52).attr('font-weight', 700).attr('font-size', 17).attr('fill', '#30176E').text('valkey.io')
  const o = svg.selectAll('g.out').data(outs).join('g').attr('transform', (_, i) => `translate(750,${70 + i * 42})`)
  o.append('rect').attr('class', 'obox').attr('width', 220).attr('height', 32).attr('rx', 8).attr('fill', '#eef1ff').attr('stroke', '#6983FF')
  o.append('text').attr('x', 12).attr('y', 21).attr('font-family', 'VK Cascadia, monospace').attr('font-size', 13).attr('fill', '#30176E').text((d) => d)
  // pipes
  repos.forEach((_, i) => svg.append('path').attr('d', `M260 ${RY(i) + 24} C 330 ${RY(i) + 24}, 330 195, 390 195`).attr('fill', 'none').attr('stroke', '#D3DDE7').attr('stroke-width', 2))
  outs.forEach((_, i) => svg.append('path').attr('d', `M590 195 C 660 195, 670 ${86 + i * 42}, 746 ${86 + i * 42}`).attr('fill', 'none').attr('stroke', '#D3DDE7').attr('stroke-width', 2))
  if (reduce) return

  const dot = (d: string, color: string, ms: number, done: () => void) => {
    const p = svg.append('path').attr('d', d).attr('fill', 'none').attr('stroke', 'none').node() as SVGPathElement
    const len = p.getTotalLength()
    const c = svg.append('circle').attr('r', 6).attr('fill', color)
    c.transition().duration(ms).ease(easeLinear)
      .attrTween('transform', () => (u: number) => { const pt = p.getPointAtLength(u * len); return `translate(${pt.x},${pt.y})` })
      .on('end', () => { c.remove(); p.remove(); done() })
  }
  const loop = () => {
    if (!alive) return
    repos.forEach((r, i) => {
      if (!r.done) return
      setTimeout(() => alive && dot(`M260 ${RY(i) + 24} C 330 ${RY(i) + 24}, 330 195, 390 195`, '#6983FF', 1100, () => {}), i * 260)
    })
    repos.forEach((r, i) => {
      if (r.done) return
      setTimeout(() => alive && dot(`M260 ${RY(i) + 24} C 330 ${RY(i) + 24}, 330 195, 390 195`, '#BCB5E7', 1100, () => {}), 800 + i * 260)
    })
    setTimeout(() => {
      outs.forEach((_, i) => setTimeout(() => alive && dot(`M590 195 C 660 195, 670 ${86 + i * 42}, 746 ${86 + i * 42}`, '#E0A2AF', 900, () => {
        svg.selectAll<SVGRectElement, string>('rect.obox').filter((_, j) => j === i).attr('fill', '#6983FF').transition().duration(500).attr('fill', '#eef1ff')
      }), i * 120))
    }, 1700)
    setTimeout(loop, 4600)
  }
  loop()
})
onBeforeUnmount(() => { alive = false })
</script>
<template>
  <svg ref="root" viewBox="0 0 1000 430" role="img" aria-label="Content from several repos is built into one site" style="width:100%;height:auto;font-family:'VK Inter',sans-serif" />
</template>
