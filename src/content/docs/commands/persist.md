---
title: PERSIST
slug: commands/persist
description: Removes the expiration time of a key.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/persist.md
---
<ul class="meta-strip"><li>Since 2.2.0</li><li>Generic</li><li>Complexity: O(1)</li><li>ACL: @fast @keyspace @write</li></ul>

<div class="syntax"><b>PERSIST</b> key</div>


Remove the existing timeout on `key`, turning the key from _volatile_ (a key
with an expire set) to _persistent_ (a key that will never expire as no timeout
is associated).

## Reply

One of the following:

* Integer: `0` if _key_ does not exist or does not have an associated timeout.
* Integer: `1` if the timeout has been removed.

## Examples

```
127.0.0.1:6379> SET mykey "Hello"
OK
127.0.0.1:6379> EXPIRE mykey 10
(integer) 1
127.0.0.1:6379> TTL mykey
(integer) 10
127.0.0.1:6379> PERSIST mykey
(integer) 1
127.0.0.1:6379> TTL mykey
(integer) -1
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/persist.md">valkey-doc/commands/persist.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/persist.json">valkey/src/commands/persist.json</a>.</p>
