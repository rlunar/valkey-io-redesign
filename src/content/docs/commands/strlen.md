---
title: STRLEN
slug: commands/strlen
description: Returns the length of a string value.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/strlen.md
---
<ul class="meta-strip"><li>Since 2.2.0</li><li>String</li><li>Complexity: O(1)</li><li>ACL: @fast @read @string</li></ul>

<div class="syntax"><b>STRLEN</b> key</div>


Returns the length of the string value stored at `key`.
An error is returned when `key` holds a non-string value.

## Reply

Integer: the length of the string stored at key, or 0 when the key does not exist.

## Examples

```
127.0.0.1:6379> SET mykey "Hello world"
OK
127.0.0.1:6379> STRLEN mykey
(integer) 11
127.0.0.1:6379> STRLEN nonexisting
(integer) 0
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/strlen.md">valkey-doc/commands/strlen.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/strlen.json">valkey/src/commands/strlen.json</a>.</p>
