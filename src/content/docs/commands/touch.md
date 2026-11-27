---
title: TOUCH
slug: commands/touch
description: Returns the number of existing keys out of those specified after updating the time they were last accessed.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 3.2.1</li><li>Generic</li><li>Complexity: O(N) where N is the number of keys that will be touched.</li><li>ACL: @fast @keyspace @read</li></ul>

<div class="syntax"><b>TOUCH</b> key [key ...]</div>


Alters the last access time of a key(s).
A key is ignored if it does not exist.

## Reply

Integer: the number of touched keys.

## Examples

```
127.0.0.1:6379> SET key1 "Hello"
OK
127.0.0.1:6379> SET key2 "World"
OK
127.0.0.1:6379> TOUCH key1 key2
(integer) 2
```

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/touch.md">valkey-doc/commands/touch.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
