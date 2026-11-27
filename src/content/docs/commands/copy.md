---
title: COPY
slug: commands/copy
description: Copies the value of a key to a new key.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/copy.md
---
<ul class="meta-strip"><li>Since 6.2.0</li><li>Generic</li><li>Complexity: O(N) worst case for collections, where N is the number of nested items. O(1) for string values.</li><li>ACL: @keyspace @slow @write</li></ul>

<div class="syntax"><b>COPY</b> source destination [DB destination-db] [REPLACE]</div>


This command copies the value stored at the `source` key to the `destination`
key.

By default, the `destination` key is created in the logical database used by the
connection. The `DB` option allows specifying an alternative logical database
index for the destination key. The `REPLACE` option removes the `destination`
key before copying the value to it.

The command returns zero when the `source` key does not exist or when the
`destination` key already exists and the `REPLACE` option is not specified.

When the `DB` option is used, the caller must have ACL permission to access
the specified destination database. See
[database permissions](/topics/acl/#database-permissions).

## Reply

One of the following:

* Integer: `1` if _source_ was copied.
* Integer: `0` if _source_ was not copied when the destination key already exists.

## Examples

```
SET dolly "sheep"
COPY dolly clone
GET clone
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/copy.md">valkey-doc/commands/copy.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/copy.json">valkey/src/commands/copy.json</a>.</p>
