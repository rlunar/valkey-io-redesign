---
title: SYNC
slug: commands/sync
description: An internal command used in replication.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/sync.md
---
<ul class="meta-strip"><li>Since 1.0.0</li><li>Server</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>SYNC</b></div>


Initiates a replication stream from the primary.

The `SYNC` command is called by Valkey replicas for initiating a replication
stream from the primary. It has been replaced in newer versions of Valkey by
 [`PSYNC`](/commands/psync/).

For more information about replication in Valkey please check the
[replication page][tr].

[tr]: /topics/replication/

## Reply

**Non-standard return value**, a bulk transfer of the data followed by `PING` and write requests from the primary.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/sync.md">valkey-doc/commands/sync.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/sync.json">valkey/src/commands/sync.json</a>.</p>
