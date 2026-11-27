---
title: MEMORY USAGE
slug: commands/memory-usage
description: Estimates the memory usage of a key.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/memory-usage.md
---
<ul class="meta-strip"><li>Since 4.0.0</li><li>Server</li><li>Complexity: O(N) where N is the number of samples.</li><li>ACL: @read @slow</li></ul>

<div class="syntax"><b>MEMORY USAGE</b> key [SAMPLES count]</div>


The `MEMORY USAGE` command reports the number of bytes that a key and its value
require to be stored in RAM.

The reported usage is the total of memory allocations for data and
administrative overheads that a key and its value require.

For nested data types, the optional `SAMPLES` option can be provided, where
`count` is the number of sampled nested values. The samples are averaged to estimate the total size.
By default, this option is set to `5`. To sample the all of the nested values, use `SAMPLES 0`.

## Reply

One of the following:

* Integer: the memory usage in bytes.
* Null: if the key does not exist.

## Examples

With Valkey v7.2.4 64-bit and **jemalloc**, the empty string measures as follows:

```
> SET "" ""
OK
> MEMORY USAGE ""
(integer) 56
```

These bytes are pure overhead at the moment as no actual data is stored, and are
used for maintaining the internal data structures of the server (include internal allocator fragmentation). Longer keys and
values show asymptotically linear usage.

```
> SET foo bar
OK
> MEMORY USAGE foo
(integer) 56
> SET foo2 mybar
OK
> MEMORY USAGE foo2
(integer) 64
> SET foo3 0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789
OK
> MEMORY USAGE foo3
(integer) 160
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/memory-usage.md">valkey-doc/commands/memory-usage.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/memory-usage.json">valkey/src/commands/memory-usage.json</a>.</p>
