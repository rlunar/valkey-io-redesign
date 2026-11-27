---
title: SLOWLOG GET
slug: commands/slowlog-get
description: Returns the slow log's entries.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/slowlog-get.md
---
<ul class="meta-strip"><li>Since 2.2.12</li><li>Server</li><li>Complexity: O(N) where N is the number of entries returned</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>SLOWLOG GET</b> [count]</div>


The `SLOWLOG GET` command returns entries from the slow log in chronological order.

The Valkey Slow Log is a system to log queries that exceeded a specified execution time.
The execution time does not include I/O operations like talking with the client, sending the reply and so forth, but just the time needed to actually execute the command (this is the only stage of command execution where the thread is blocked and can not serve other requests in the meantime).

A new entry is added to the slow log whenever a command exceeds the execution time threshold defined by the `slowlog-log-slower-than` configuration directive.
The maximum number of entries in the slow log is governed by the `slowlog-max-len` configuration directive.

By default the command returns latest ten entries in the log. The optional `count` argument limits the number of returned entries, so the command returns at most up to `count` entries, the special number -1 means return all entries.

Each entry from the slow log is comprised of the following six values:

1. A unique progressive identifier for every slow log entry.
2. The unix timestamp at which the logged command was processed.
3. The amount of time needed for its execution, in microseconds.
4. The array composing the arguments of the command.
5. Client IP address and port.
6. Client name if set via the `CLIENT SETNAME` command.

The entry's unique ID can be used in order to avoid processing slow log entries multiple times (for instance you may have a script sending you an email alert for every new slow log entry).
The ID is never reset in the course of the Valkey server execution, only a server
restart will reset it.

## Alternative

`COMMANDLOG GET <count> SLOW`.

## Reply

Array of slow log entries per the above format.

## History

| Version | Change |
|---|---|
| 4.0.0 | Added client IP address, port and name to the reply. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/slowlog-get.md">valkey-doc/commands/slowlog-get.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/slowlog-get.json">valkey/src/commands/slowlog-get.json</a>.</p>
