---
title: LASTSAVE
slug: commands/lastsave
description: Returns the Unix timestamp of the last successful save to disk.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Server</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @fast</li></ul>

<div class="syntax"><b>LASTSAVE</b></div>


Return the UNIX TIME of the last DB save executed with success.
A client may check if a [`BGSAVE`](/commands/bgsave/) command succeeded reading the `LASTSAVE` value,
then issuing a `BGSAVE` command and checking at regular intervals every N
seconds if `LASTSAVE` changed. Valkey considers the database saved successfully at startup.

## Reply

Integer: UNIX TIME of the last DB save executed with success.

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/lastsave.md">valkey-doc/commands/lastsave.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
