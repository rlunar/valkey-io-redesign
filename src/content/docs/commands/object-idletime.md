---
title: OBJECT IDLETIME
slug: commands/object-idletime
description: Returns the time since the last access to an object.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/object-idletime.md
---
<ul class="meta-strip"><li>Since 2.2.3</li><li>Generic</li><li>Complexity: O(1)</li><li>ACL: @keyspace @read @slow</li></ul>

<div class="syntax"><b>OBJECT IDLETIME</b> key</div>


This command returns the time in seconds since the last access to the value stored at `<key>`.

The command is only available when the `maxmemory-policy` configuration directive is not set to one of the LFU policies.

## Reply

One of the following:

Integer: the idle time in seconds.

Null: if _key_ doesn't exist.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/object-idletime.md">valkey-doc/commands/object-idletime.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/object-idletime.json">valkey/src/commands/object-idletime.json</a>.</p>
