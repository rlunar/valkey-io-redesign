---
title: LATENCY RESET
slug: commands/latency-reset
description: Resets the latency data for one or more events.
sidebar:
  hidden: true
---
<ul class="meta-strip"><li>Since 2.8.13</li><li>Server</li><li>Complexity: O(1)</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>LATENCY RESET</b> [event [event ...]]</div>


The `LATENCY RESET` command resets the latency spikes time series of all, or only some, events.

When the command is called without arguments, it resets all the
events, discarding the currently logged latency spike events, and resetting
the maximum event time register.

It is possible to reset only specific events by providing the `event` names
as arguments.

Valid values for `event` are:
* `active-defrag-cycle`
* `aof-fsync-always`
* `aof-stat`
* `aof-rewrite-diff-write`
* `aof-rename`
* `aof-write`
* `aof-write-active-child`
* `aof-write-alone`
* `aof-write-pending-fsync`
* `command`
* `expire-cycle`
* `eviction-cycle`
* `eviction-del`
* `fast-command`
* `fork`
* `rdb-unlink-temp-file`

For more information refer to the [Latency Monitoring Framework page][lm].

[lm]: /topics/latency-monitor/

## Reply

Integer: the number of event time series that were reset.

---

<p class="doc-source">Source: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/latency-reset.md">valkey-doc/commands/latency-reset.md</a> and <code>valkey</code> command metadata. CC BY-SA 4.0.</p>
