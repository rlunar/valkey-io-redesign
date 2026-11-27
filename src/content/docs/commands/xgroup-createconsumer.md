---
title: XGROUP CREATECONSUMER
slug: commands/xgroup-createconsumer
description: Creates a consumer in a consumer group.
sidebar:
  hidden: true
editUrl: https://github.com/valkey-io/valkey-doc/edit/main/commands/xgroup-createconsumer.md
---
<ul class="meta-strip"><li>Since 6.2.0</li><li>Stream</li><li>Complexity: O(1)</li><li>ACL: @slow @stream @write</li></ul>

<div class="syntax"><b>XGROUP CREATECONSUMER</b> key group consumer</div>


Create a consumer named `<consumername>` in the consumer group `<groupname>` of the stream that's stored at `<key>`.

Consumers are also created automatically whenever an operation, such as `XREADGROUP`, references a consumer that doesn't exist.
This is valid for `XREADGROUP` only when there is data in the stream.

## Reply

Integer: the number of created consumers, either 0 or 1.

---

<p class="doc-source">Description: <a href="https://github.com/valkey-io/valkey-doc/blob/main/commands/xgroup-createconsumer.md">valkey-doc/commands/xgroup-createconsumer.md</a> (CC BY-SA 4.0). Metadata: <a href="https://github.com/valkey-io/valkey/blob/unstable/src/commands/xgroup-createconsumer.json">valkey/src/commands/xgroup-createconsumer.json</a>.</p>
