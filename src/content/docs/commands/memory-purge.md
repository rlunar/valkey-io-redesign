---
title: MEMORY PURGE
slug: commands/memory-purge
description: Asks the allocator to release memory.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/memory-purge.md
---
<ul class="meta-strip"><li>Since 4.0.0</li><li>Server</li><li>Complexity: Depends on how much memory is allocated, could be slow</li><li>ACL: @slow</li></ul>

<div class="syntax"><b>MEMORY PURGE</b></div>


The `MEMORY PURGE` command attempts to purge dirty pages so these can be
reclaimed by the allocator.

This command is currently implemented only when using **jemalloc** as an
allocator, and evaluates to a benign NOOP for all others.

## Reply

`OK`.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/memory-purge.md">valkey-doc/commands/memory-purge.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/memory-purge.json">valkey/src/commands/memory-purge.json</a>.</p>
