---
title: MEMORY MALLOC-STATS
slug: commands/memory-malloc-stats
description: Returns the allocator statistics.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 4.0.0</li><li>Server</li><li>Complexity: Depends on how much memory is allocated, could be slow</li><li>ACL: @slow</li></ul>

<div class="syntax"><b>MEMORY MALLOC-STATS</b></div>


The `MEMORY MALLOC-STATS` command provides an internal statistics report from
the memory allocator.

This command is currently implemented only when using **jemalloc** as an
allocator, and evaluates to a benign NOOP for all others.

## Reply

Verbatim string: the memory allocator's internal statistics report.

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/memory-malloc-stats.md">valkey-doc/commands/memory-malloc-stats.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
