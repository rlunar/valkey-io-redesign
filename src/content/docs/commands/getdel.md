---
title: GETDEL
slug: commands/getdel
description: Returns the string value of a key after deleting the key.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/getdel.md
---
<ul class="meta-strip"><li>Since 6.2.0</li><li>String</li><li>Complexity: O(1)</li><li>ACL: @fast @string @write</li></ul>

<div class="syntax"><b>GETDEL</b> key</div>


Get the value of `key` and delete the key.
This command is similar to `GET`, except for the fact that it also deletes the key on success (if and only if the key's value type is a string).

## Reply

One of the following:

* String: the value of the key.
* Null: if the key does not exist or if the key's value type is not a string.

## Examples

```
127.0.0.1:6379> SET mykey "Hello"
OK
127.0.0.1:6379> GETDEL mykey
"Hello"
127.0.0.1:6379> GET mykey
(nil)
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/getdel.md">valkey-doc/commands/getdel.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/getdel.json">valkey/src/commands/getdel.json</a>.</p>
