---
title: PSYNC
slug: commands/psync
description: An internal command used in replication.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 2.8.0</li><li>Server</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>PSYNC</b> replicationid offset</div>


Initiates a replication stream from the primary.

The `PSYNC` command is called by Valkey replicas for initiating a replication
stream from the primary.

For more information about replication in Valkey please check the
[replication page][tr].

[tr]: /topics/replication/

## Reply

**Non-standard return value**, a bulk transfer of the data followed by `PING` and write requests from the primary.

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/psync.md">valkey-doc/commands/psync.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
