---
title: DUMP
slug: commands/dump
description: Returns a serialized representation of the value stored at a key.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/dump.md
---
<ul class="meta-strip"><li>Since 2.6.0</li><li>Generic</li><li>Complexity: O(1) to access the key and additional O(N*M) to serialize it, where N is the number of objects composing the value and M their average size. For small string values the time complexity is thus O(1)+O(1*M) where M is small, so simply O(1).</li><li>ACL: @keyspace @read @slow</li></ul>

<div class="syntax"><b>DUMP</b> key</div>


Serialize the value stored at key in a Valkey-specific format and return it to
the user.
The returned value can be synthesized back into a Valkey key using the [`RESTORE`](/commands/restore/)
command.

The serialization format is opaque and non-standard, however it has a few
semantic characteristics:

* It contains a 64-bit checksum that is used to make sure errors will be
  detected.
  The `RESTORE` command makes sure to check the checksum before synthesizing a
  key using the serialized value.
* Values are encoded in the same format used by RDB.
* An RDB version is encoded inside the serialized value, so that different Valkey
  versions with incompatible RDB formats will refuse to process the serialized
  value.

The serialized value does NOT contain expire information.
In order to capture the time to live of the current value the [`PTTL`](/commands/pttl/) command
should be used.

If `key` does not exist a nil bulk reply is returned.

## Reply

One of the following:

* String: the serialized value of the key.
* Null: the key does not exist.

## Examples

```
> SET mykey 10
OK
> DUMP mykey
"\x00\xc0\n\n\x00n\x9fWE\x0e\xaec\xbb"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/dump.md">valkey-doc/commands/dump.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/dump.json">valkey/src/commands/dump.json</a>.</p>
