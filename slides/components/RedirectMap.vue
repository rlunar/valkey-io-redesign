<script setup lang="ts">
// D3 animation: each click draws one more old URL -> new URL redirect.
import { ref, watch, onMounted } from 'vue'
import { select } from 'd3-selection'
import 'd3-transition'

const props = defineProps<{ step: number }>()
const root = ref<SVGSVGElement | null>(null)
const rows = [
  { from: 'glide.valkey.io/*', to: 'valkey.io/glide/*', state: 'proposed' },
  { from: 'spring.valkey.io/*', to: 'valkey.io/spring/*', state: 'proposed' },
  { from: 'valkey-admin.valkey.io/*', to: 'valkey.io/valkey-admin/*', state: 'proposed' },
  { from: 'planet.valkey.io', to: 'valkey.io/planet/', state: 'proposed' },
  { from: 'valkey.io/docs/topics/*', to: 'valkey.io/topics/*', state: 'in the mockup' },
  { from: 'valkey.io/commands/SET/', to: 'valkey.io/commands/set/', state: 'in the mockup' },
]
const Y = (i: number) => 24 + i * 62
function draw(step: number, animate: boolean) {
  const svg = select(root.value!)
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  svg.selectAll('g.row').each(function (_, i) {
    const on = i < step
    const g = select(this)
    g.select('path').each(function () {
      const len = (this as SVGPathElement).getTotalLength()
      const p = select(this).attr('stroke-dasharray', len)
      if (on) p.transition().duration(animate && !reduce ? 700 : 0).attr('stroke-dashoffset', 0)
      else p.attr('stroke-dashoffset', len)
    })
    g.select('.to').transition().duration(animate && !reduce ? 500 : 0).delay(animate && !reduce && on ? 500 : 0).attr('opacity', on ? 1 : 0.18)
    g.select('.state').transition().duration(animate && !reduce ? 500 : 0).attr('opacity', on ? 1 : 0)
  })
}
onMounted(() => {
  const svg = select(root.value!)
  const g = svg.selectAll('g.row').data(rows).join('g').attr('class', 'row').attr('transform', (_, i) => `translate(0,${Y(i)})`)
  g.append('rect').attr('width', 340).attr('height', 44).attr('rx', 9).attr('fill', '#fff').attr('stroke', '#9aa5b1').attr('stroke-dasharray', '5 4')
  g.append('text').attr('x', 14).attr('y', 28).attr('font-family', 'VK Cascadia, monospace').attr('font-size', 14).attr('fill', '#1A2026').text((d) => d.from)
  g.append('path').attr('d', 'M346 22 L 560 22').attr('stroke', '#6983FF').attr('stroke-width', 2.5).attr('fill', 'none').attr('marker-end', 'url(#ra)')
  g.append('text').attr('x', 453).attr('y', 14).attr('text-anchor', 'middle').attr('font-size', 11).attr('fill', '#6983FF').text('301')
  const to = g.append('g').attr('class', 'to')
  to.append('rect').attr('x', 566).attr('width', 330).attr('height', 44).attr('rx', 9).attr('fill', '#eef1ff').attr('stroke', '#6983FF').attr('stroke-width', 2)
  to.append('text').attr('x', 580).attr('y', 28).attr('font-family', 'VK Cascadia, monospace').attr('font-size', 14).attr('fill', '#30176E').text((d) => d.to)
  g.append('text').attr('class', 'state').attr('x', 906).attr('y', 27).attr('font-size', 11.5).attr('font-weight', 700)
    .attr('fill', (d) => (d.state === 'proposed' ? '#642637' : '#30176E')).text((d) => d.state)
  svg.append('defs').append('marker').attr('id', 'ra').attr('viewBox', '0 0 10 10').attr('refX', 8).attr('refY', 5).attr('markerWidth', 7).attr('markerHeight', 7).attr('orient', 'auto')
    .append('path').attr('d', 'M0 0L10 5L0 10z').attr('fill', '#6983FF')
  draw(props.step, false)
})
watch(() => props.step, (s, o) => draw(s, Math.abs(s - (o ?? 0)) <= 1))
</script>
<template>
  <svg ref="root" viewBox="0 0 1000 400" role="img" aria-label="Old URLs redirect to their new paths" style="width:100%;height:auto;font-family:'VK Inter',sans-serif" />
</template>
