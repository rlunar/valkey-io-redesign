---
title: RESTORE-ASKING
slug: commands/restore-asking
description: An internal command for migrating keys in a cluster.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 3.0.0</li><li>Server</li><li>Complexity: O(1) to create the new key and additional O(N*M) to reconstruct the serialized value, where N is the number of objects composing the value and M their average size. For small string values the time complexity is thus O(1)+O(1*M) where M is small, so simply O(1). However for sorted set values the complexity is O(N*M*log(N)) because inserting values into sorted sets is O(log(N)).</li><li>ACL: @dangerous @keyspace @slow @write</li></ul>

<div class="syntax"><b>RESTORE-ASKING</b> key ttl serialized-value [REPLACE] [ABSTTL] [IDLETIME seconds | FREQ frequency]</div>


The `RESTORE-ASKING` command is an internal command.
It is used by a Valkey cluster primary during slot migration.

## Reply

`OK`.

## History

| Version | Change |
|---|---|
| 3.0.0 | Added the `REPLACE` modifier. |
| 5.0.0 | Added the `ABSTTL` modifier. |
| 5.0.0 | Added the `IDLETIME` and `FREQ` options. |


---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/restore-asking.md">valkey-doc/commands/restore-asking.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
