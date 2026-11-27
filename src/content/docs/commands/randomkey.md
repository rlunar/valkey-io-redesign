---
title: RANDOMKEY
slug: commands/randomkey
description: Returns a random key name from the database.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/randomkey.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Generic</li><li>Complexity: O(1)</li><li>ACL: @keyspace @read @slow</li></ul>

<div class="syntax"><b>RANDOMKEY</b></div>


Return a random key from the currently selected database.

## Reply

One of the following:

* Null: when the database is empty.
* String: a random key in the database.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/randomkey.md">valkey-doc/commands/randomkey.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/randomkey.json">valkey/src/commands/randomkey.json</a>.</p>
