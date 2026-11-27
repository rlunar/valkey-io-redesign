---
title: OBJECT FREQ
slug: commands/object-freq
description: Returns the logarithmic access frequency counter of an object.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/object-freq.md
---
<ul class="meta-strip"><li>Since 4.0.0</li><li>Generic</li><li>Complexity: O(1)</li><li>ACL: @keyspace @read @slow</li></ul>

<div class="syntax"><b>OBJECT FREQ</b> key</div>


This command returns the logarithmic access frequency counter of a Valkey object stored at `<key>`.

The command is only available when the `maxmemory-policy` configuration directive is set to one of the LFU policies.

## Reply

One of the following:

Integer: the counter's value.

Null: if _key_ doesn't exist.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/object-freq.md">valkey-doc/commands/object-freq.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/object-freq.json">valkey/src/commands/object-freq.json</a>.</p>
