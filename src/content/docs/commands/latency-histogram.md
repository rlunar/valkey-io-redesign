---
title: LATENCY HISTOGRAM
slug: commands/latency-histogram
description: Returns the cumulative distribution of latencies of a subset or all commands.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/latency-histogram.md
---
<ul class="meta-strip"><li>Since 7.0.0</li><li>Server</li><li>Complexity: O(N) where N is the number of commands with latency information being retrieved.</li><li>ACL: @admin @dangerous @slow</li></ul>

<div class="syntax"><b>LATENCY HISTOGRAM</b> [COMMAND [COMMAND ...]]</div>


`LATENCY HISTOGRAM` returns a cumulative distribution of commands' latencies in histogram format.

By default, all available latency histograms are returned.
You can filter the reply by providing specific command names.

Each histogram consists of the following fields:

* Command name
* The total calls for that command
* A map of time buckets:
  * Each bucket represents a latency range
  * Each bucket covers twice the previous bucket's range
  * Empty buckets are excluded from the reply
  * The tracked latencies are between 1 microsecond and roughly 1 second
  * Everything above 1 second is considered +Inf
  * At max, there will be log2(1,000,000,000)=30 buckets

This command requires the extended latency monitoring feature to be enabled, which is the default.
If you need to enable it, call [`CONFIG SET latency-tracking yes`](/commands/config-set/).

To delete the latency histograms' data use the [`CONFIG RESETSTAT`](/commands/config-resetstat/) command.

## Reply

Map where each key is a command name, and each value is a map with the total calls, and an inner map of the histogram time buckets.

## Examples

```
127.0.0.1:6379> LATENCY HISTOGRAM set
1# "set" =>
   1# "calls" => (integer) 100000
   2# "histogram_usec" =>
      1# (integer) 1 => (integer) 99583
      2# (integer) 2 => (integer) 99852
      3# (integer) 4 => (integer) 99914
      4# (integer) 8 => (integer) 99940
      5# (integer) 16 => (integer) 99968
      6# (integer) 33 => (integer) 100000
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/latency-histogram.md">valkey-doc/commands/latency-histogram.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/latency-histogram.json">valkey/src/commands/latency-histogram.json</a>.</p>
