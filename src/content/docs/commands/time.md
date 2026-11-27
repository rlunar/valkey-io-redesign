---
title: TIME
slug: commands/time
description: Returns the server time.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/time.md
---
<ul class="meta-strip"><li>Since 2.6.0</li><li>Server</li><li>Complexity: O(1)</li><li>ACL: @fast</li></ul>

<div class="syntax"><b>TIME</b></div>


The `TIME` command returns the current server time as a two items lists: a Unix
timestamp and the amount of microseconds already elapsed in the current second.
Basically the interface is very similar to the one of the `gettimeofday` system
call.

## Reply

Array: specifically, a two-element array consisting of the Unix timestamp in seconds and the microseconds' count.

## Examples

```
127.0.0.1:6379> TIME
1) "1714701491"
2) "723379"
127.0.0.1:6379> TIME
1) "1714701491"
2) "731773"
```

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/time.md">valkey-doc/commands/time.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/time.json">valkey/src/commands/time.json</a>.</p>
