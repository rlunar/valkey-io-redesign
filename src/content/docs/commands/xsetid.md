---
title: XSETID
slug: commands/xsetid
description: An internal command for replicating stream values.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/xsetid.md
---
<ul class="meta-strip"><li>Since 5.0.0</li><li>Stream</li><li>Complexity: O(1)</li><li>ACL: @fast @stream @write</li></ul>

<div class="syntax"><b>XSETID</b> key last-id [ENTRIESADDED entries-added] [MAXDELETEDID max-deleted-id]</div>


The `XSETID` command is an internal command.
It is used by a Valkey primary to replicate the last delivered ID of streams.

## Reply

`OK`.

## History

| Version | Change |
|---|---|
| 7.0.0 | Added the `entries_added` and `max_deleted_entry_id` arguments. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/xsetid.md">valkey-doc/commands/xsetid.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/xsetid.json">valkey/src/commands/xsetid.json</a>.</p>
