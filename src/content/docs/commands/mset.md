---
title: MSET
slug: commands/mset
description: Atomically creates or modifies the string values of one or more keys.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/mset.md
---
<ul class="meta-strip"><li>Since 1.0.1</li><li>String</li><li>Complexity: O(N) where N is the number of keys to set.</li><li>ACL: @slow @string @write</li></ul>

<div class="syntax"><b>MSET</b> key value [key value ...]</div>


Sets the given keys to their respective values.
`MSET` replaces existing values with new values, just as regular `SET`.
See `MSETNX` if you don't want to overwrite existing values.

`MSET` is atomic, so all given keys are set at once.
It is not possible for clients to see that some of the keys were updated while
others are unchanged.

## Reply

`OK`, since `MSET` can't fail.

## Examples

```
127.0.0.1:6379> MSET key1 "Hello" key2 "World"
OK
127.0.0.1:6379> GET key1
"Hello"
127.0.0.1:6379> GET key2
"World"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/mset.md">valkey-doc/commands/mset.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/mset.json">valkey/src/commands/mset.json</a>.</p>
