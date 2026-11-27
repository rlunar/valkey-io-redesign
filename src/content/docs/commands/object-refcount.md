---
title: OBJECT REFCOUNT
slug: commands/object-refcount
description: Returns the reference count of a value of a key.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/object-refcount.md
---
<ul class="meta-strip"><li>Since 2.2.3</li><li>Generic</li><li>Complexity: O(1)</li><li>ACL: @keyspace @read @slow</li></ul>

<div class="syntax"><b>OBJECT REFCOUNT</b> key</div>


This command returns the reference count of the stored at `<key>`.

## Reply

One of the following:

Integer: the number of references.

Null: if _key_ doesn't exist.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/object-refcount.md">valkey-doc/commands/object-refcount.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/object-refcount.json">valkey/src/commands/object-refcount.json</a>.</p>
