---
title: PFADD
slug: commands/pfadd
description: Adds elements to a HyperLogLog key. Creates the key if it doesn't exist.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/pfadd.md
---
<ul class="meta-strip"><li>Since 2.8.9</li><li>HyperLogLog</li><li>Complexity: O(1) to add every element.</li><li>ACL: @fast @hyperloglog @write</li></ul>

<div class="syntax"><b>PFADD</b> key [element [element ...]]</div>


Adds all the element arguments to the HyperLogLog data structure stored at the variable name specified as first argument.

As a side effect of this command the HyperLogLog internals may be updated to reflect a different estimation of the number of unique items added so far (the cardinality of the set).

If the approximated cardinality estimated by the HyperLogLog changed after executing the command, `PFADD` returns 1, otherwise 0 is returned. The command automatically creates an empty HyperLogLog structure (that is, a String of a specified length and with a given encoding) if the specified key does not exist.

To call the command without elements but just the variable name is valid, this will result into no operation performed if the variable already exists, or just the creation of the data structure if the key does not exist (in the latter case 1 is returned).

For an introduction to HyperLogLog data structure check the [`PFCOUNT`](/commands/pfcount/) command page.

## Reply

One of the following:

* Integer: `1` if at least one HyperLogLog internal register was altered.
* Integer: `0` if no HyperLogLog internal registers were altered.

## Examples

```
127.0.0.1:6379> PFADD hll a b c d e f g
(integer) 1
127.0.0.1:6379> PFCOUNT hll
(integer) 7
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/pfadd.md">valkey-doc/commands/pfadd.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/pfadd.json">valkey/src/commands/pfadd.json</a>.</p>
