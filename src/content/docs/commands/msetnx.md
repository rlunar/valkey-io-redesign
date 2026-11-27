---
title: MSETNX
slug: commands/msetnx
description: Atomically modifies the string values of one or more keys only when all keys don't exist.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/msetnx.md
---
<ul class="meta-strip"><li>Since 1.0.1</li><li>String</li><li>Complexity: O(N) where N is the number of keys to set.</li><li>ACL: @slow @string @write</li></ul>

<div class="syntax"><b>MSETNX</b> key value [key value ...]</div>


Sets the given keys to their respective values.
`MSETNX` will not perform any operation at all even if just a single key already
exists.

Because of this semantic `MSETNX` can be used in order to set different keys
representing different fields of a unique logic object in a way that ensures
that either all the fields or none at all are set.

`MSETNX` is atomic, so all given keys are set at once.
It is not possible for clients to see that some of the keys were updated while
others are unchanged.

## Reply

One of the following:

* Integer: `0` if no key was set (at least one key already existed).
* Integer: `1` if all the keys were set.

## Examples

```
127.0.0.1:6379> MSETNX key1 "Hello" key2 "there"
(integer) 1
127.0.0.1:6379> MSETNX key2 "new" key3 "world"
(integer) 0
127.0.0.1:6379> MGET key1 key2 key3
1) "Hello"
2) "there"
3) (nil)
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/msetnx.md">valkey-doc/commands/msetnx.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/msetnx.json">valkey/src/commands/msetnx.json</a>.</p>
