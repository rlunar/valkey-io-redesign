---
title: XINFO CONSUMERS
slug: commands/xinfo-consumers
description: Returns a list of the consumers in a consumer group.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/xinfo-consumers.md
---
<ul class="meta-strip"><li>Since 5.0.0</li><li>Stream</li><li>Complexity: O(1)</li><li>ACL: @read @slow @stream</li></ul>

<div class="syntax"><b>XINFO CONSUMERS</b> key group</div>


This command returns the list of consumers that belong to the `<groupname>` consumer group of the stream stored at `<key>`.

The following information is provided for each consumer in the group:

* **name**: the consumer's name
* **pending**: the number of entries in the PEL: pending messages for the consumer, which are messages that were delivered but are yet to be acknowledged
* **idle**: the number of milliseconds that have passed since the consumer's last attempted interaction (Examples: `XREADGROUP`, `XCLAIM`, `XAUTOCLAIM`)
* **inactive**: the number of milliseconds that have passed since the consumer's last successful interaction (Examples: `XREADGROUP` that actually read some entries into the PEL, `XCLAIM`/`XAUTOCLAIM` that actually claimed some entries)

## Reply

Array of consumers and their attributes.

## Examples

```
> XINFO CONSUMERS mystream mygroup
1) 1) name
   2) "Alice"
   3) pending
   4) (integer) 1
   5) idle
   6) (integer) 9104628
   7) inactive
   8) (integer) 18104698
2) 1) name
   2) "Bob"
   3) pending
   4) (integer) 1
   5) idle
   6) (integer) 83841983
   7) inactive
   8) (integer) 993841998
```

## History

| Version | Change |
|---|---|
| 7.2.0 | Added the `inactive` field, and changed the meaning of `idle`. |


---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/xinfo-consumers.md">valkey-doc/commands/xinfo-consumers.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/xinfo-consumers.json">valkey/src/commands/xinfo-consumers.json</a>.</p>
