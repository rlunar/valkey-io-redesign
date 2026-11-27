---
title: MEMORY MALLOC-STATS
slug: commands/memory-malloc-stats
description: Returns the allocator statistics.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/memory-malloc-stats.md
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

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/memory-malloc-stats.md">valkey-doc/commands/memory-malloc-stats.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/memory-malloc-stats.json">valkey/src/commands/memory-malloc-stats.json</a>.</p>
