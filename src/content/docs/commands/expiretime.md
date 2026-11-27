---
title: EXPIRETIME
slug: commands/expiretime
description: Returns the expiration time of a key as a Unix timestamp.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/expiretime.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Generic</li><li>Complexity: O(1)</li><li>ACL: @fast @keyspace @read</li></ul>

<div class="syntax"><b>EXPIRETIME</b> key</div>


Returns the absolute Unix timestamp (since January 1, 1970) in seconds at which the given key will expire.

See also the [`PEXPIRETIME`](/commands/pexpiretime/) command which returns the same information with milliseconds resolution.

## Reply

One of the following:

* Integer: the expiration Unix timestamp in seconds.
* Integer: `-1` if the key exists but has no associated expiration time.
* Integer: `-2` if the key does not exist.

## Examples

```
127.0.0.1:6379> SET mykey "Hello"
OK
127.0.0.1:6379> EXPIREAT mykey 33177117420
(integer) 1
127.0.0.1:6379> EXPIRETIME mykey
(integer) 33177117420
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/expiretime.md">valkey-doc/commands/expiretime.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/expiretime.json">valkey/src/commands/expiretime.json</a>.</p>
