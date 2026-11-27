---
title: RESTORE
slug: commands/restore
description: Creates a key from the serialized representation of a value.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/restore.md
---
<ul class="meta-strip"><li>Since 2.6.0</li><li>Generic</li><li>Complexity: O(1) to create the new key and additional O(N*M) to reconstruct the serialized value, where N is the number of objects composing the value and M their average size. For small string values the time complexity is thus O(1)+O(1*M) where M is small, so simply O(1). However for sorted set values the complexity is O(N*M*log(N)) because inserting values into sorted sets is O(log(N)).</li><li>ACL: @dangerous @keyspace @slow @write</li></ul>

<div class="syntax"><b>RESTORE</b> key ttl serialized-value [REPLACE] [ABSTTL] [IDLETIME seconds | FREQ frequency]</div>


Create a key associated with a value that is obtained by deserializing the
provided serialized value (obtained via [`DUMP`](/commands/dump/)).

If `ttl` is 0 the key is created without any expire, otherwise the specified
expire time (in milliseconds) is set.

If the `ABSTTL` modifier was used, `ttl` should represent an absolute
[Unix timestamp][hewowu] (in milliseconds) in which the key will expire.

[hewowu]: http://en.wikipedia.org/wiki/Unix_time

For eviction purposes, you may use the `IDLETIME` or `FREQ` modifiers. See
[`OBJECT`](/commands/object/) for more information.

`RESTORE` will return a "Target key name is busy" error when `key` already
exists unless you use the `REPLACE` modifier.

`RESTORE` checks the RDB version and data checksum.
If they don't match an error is returned.

## Reply

`OK`.

## Examples

```
127.0.0.1:6379> DEL mykey
(integer) 0
127.0.0.1:6379> RESTORE mykey 0 "\n\x17\x17\x00\x00\x00\x12\x00\x00\x00\x03\x00\
                        x00\xc0\x01\x00\x04\xc0\x02\x00\x04\xc0\x03\x00\
                        xff\x04\x00u#<\xc0;.\xe9\xdd"
OK
127.0.0.1:6379> TYPE mykey
list
127.0.0.1:6379> LRANGE mykey 0 -1
1) "1"
2) "2"
3) "3"
```

## History

| Version | Change |
|---|---|
| 3.0.0 | Added the `REPLACE` modifier. |
| 5.0.0 | Added the `ABSTTL` modifier. |
| 5.0.0 | Added the `IDLETIME` and `FREQ` options. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/restore.md">valkey-doc/commands/restore.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/restore.json">valkey/src/commands/restore.json</a>.</p>
