---
title: RESET
slug: commands/reset
description: Resets the connection.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/reset.md
---
<ul class="meta-strip"><li>Since 6.2.0</li><li>Connection</li><li>Complexity: O(1)</li><li>ACL: @connection @fast</li></ul>

<div class="syntax"><b>RESET</b></div>


This command performs a full reset of the connection's server-side context, 
mimicking the effect of disconnecting and reconnecting again.

When the command is called from a regular client connection, it does the
following:

* Discards the current `MULTI` transaction block, if one exists.
* Unwatches all keys `WATCH`ed by the connection.
* Disables `CLIENT TRACKING`, if in use.
* Sets the connection to `READWRITE` mode.
* Cancels the connection's `ASKING` mode, if previously set.
* Sets `CLIENT REPLY` to `ON`.
* Sets the protocol version to RESP2.
* `SELECT`s database 0.
* Exits `MONITOR` mode, when applicable.
* Aborts Pub/Sub's subscription state (`SUBSCRIBE` and `PSUBSCRIBE`), when
  appropriate.
* Deauthenticates the connection, requiring a call `AUTH` to reauthenticate when
  authentication is enabled.
* Turns off `NO-EVICT` mode.
* Turns off `NO-TOUCH` mode.

## Reply

`RESET`.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/reset.md">valkey-doc/commands/reset.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/reset.json">valkey/src/commands/reset.json</a>.</p>
