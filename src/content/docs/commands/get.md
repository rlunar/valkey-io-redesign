---
title: GET
slug: commands/get
description: Returns the string value of a key.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/get.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>String</li><li>Complexity: O(1)</li><li>ACL: @fast @read @string</li></ul>

<div class="syntax"><b>GET</b> key</div>


Get the value of `key`.
If the key does not exist the special value `nil` is returned.
An error is returned if the value stored at `key` is not a string, because `GET`
only handles string values.

## Reply

One of the following:

* String: the value of the key.
* Null: if the key does not exist.

## Examples

```
127.0.0.1:6379> GET nonexisting
(nil)
127.0.0.1:6379> SET mykey "Hello"
OK
127.0.0.1:6379> GET mykey
"Hello"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/get.md">valkey-doc/commands/get.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/get.json">valkey/src/commands/get.json</a>.</p>
