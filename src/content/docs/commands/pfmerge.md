---
title: PFMERGE
slug: commands/pfmerge
description: Merges one or more HyperLogLog values into a single key.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/pfmerge.md
---
<ul class="meta-strip"><li>Since 2.8.9</li><li>HyperLogLog</li><li>Complexity: O(N) to merge N HyperLogLogs, but with high constant times.</li><li>ACL: @hyperloglog @slow @write</li></ul>

<div class="syntax"><b>PFMERGE</b> destkey [sourcekey [sourcekey ...]]</div>


Merge multiple HyperLogLog values into a unique value that will approximate
the cardinality of the union of the observed Sets of the source HyperLogLog
structures.

The computed merged HyperLogLog is set to the destination variable, which is
created if does not exist (defaulting to an empty HyperLogLog).

If the destination variable exists, it is treated as one of the source sets 
and its cardinality will be included in the cardinality of the computed
HyperLogLog.

## Reply

`OK`.

## Examples

```
127.0.0.1:6379> PFADD hll1 foo bar zap a
(integer) 1
127.0.0.1:6379> PFADD hll2 a b c foo
(integer) 1
127.0.0.1:6379> PFMERGE hll3 hll1 hll2
OK
127.0.0.1:6379> PFCOUNT hll3
(integer) 6
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/pfmerge.md">valkey-doc/commands/pfmerge.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/pfmerge.json">valkey/src/commands/pfmerge.json</a>.</p>
